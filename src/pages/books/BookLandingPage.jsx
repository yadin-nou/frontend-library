import React, { useEffect, useState } from "react";
import {
  Button,
  Card,
  Col,
  Row,
  Tabs,
  Tab,
  Badge,
  Container,
} from "react-bootstrap";
import { MdFavoriteBorder } from "react-icons/md";
import { Alert } from "react-bootstrap";
import {
  Link,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
// import { getAllBooks } from "../../axiosHelp/axiosConnected";
import { toast } from "react-toastify";
import { renderStars } from "../../utils/starRating";
import { getAllBooksAction } from "../../features/book/bookAction";
import { useDispatch, useSelector } from "react-redux";
import { setCart } from "../../features/cart/cartSlice";
import BookCarousel from "./BookCarousel";

const BookLandingPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search");
  const dt = searchParams.get("dt");
  // console.log(useParams());
  // console.log(id, "---", search);
  const isSearch = search === "true" ? `&search=true&dt=${dt}` : "";
  const dispatch = useDispatch();
  const navi = useNavigate();
  const [preLocate, setPreLocate] = useState("");
  const location = useLocation();
  const imgPath =
    import.meta.env.VITE_SERVER_URL || "https://dxarrq58gv8t9.cloudfront.net";
  const bookDetail = useSelector((state) =>
    state.bookInfo.bookCollection.find((bid) => bid._id === id),
  );
  const review = useSelector((state) => state.reviewInfo.reviews);
  const relatedBook = useSelector((state) =>
    state.bookInfo.bookCollection.slice(5, 10),
  );
  const showReview = review.filter((rev) => rev.bookId?._id === id);
  const carts = useSelector((state) => state.cartInfo.cart);

  //  console.log(showReview.length, "Book Id");
  //const [bookDetail, setBookDetail] = useState(null);
  // const getBookDetails = async () => {
  //   const pendingResp = getAllBooksAction({ _id: id });
  //   toast.promise(pendingResp, { pending: "Please wait...." });
  //   const books = await pendingResp;
  //   setBookDetail(books.book[0]);
  // };
  const from = location.state?.from || "/?books" + isSearch;

  useEffect(() => {
    window.scrollTo(0, 0);
    // bookDetail not exist or refresh page

    // if (!bookDetail) {
    //   dispatch(getAllBooksAction({ _id: id }));
    // }
    if (!relatedBook.lenth) {
      dispatch(getAllBooksAction());
    }
    // getBookDetails();
    setPreLocate(from);
  }, [id]);
  if (!bookDetail) {
    return (
      <p className="d-flex justify-content-center text-danger">
        Book Not Found!
      </p>
    );
  }
  const {
    title,
    author,
    availability,
    averageRating,
    description,
    genre,
    imgURL,
    isbn,
    imageList,
    expectAvailabilityDate,
  } = bookDetail;

  const handleAddToCart = () => {
    //console.log(carts);
    let isInclude = false;
    carts.map((book) => {
      if (book._id?.includes(id)) {
        toast.warning("This book has already in your Carts!");
        isInclude = true;
        return;
      }
    });
    !isInclude && dispatch(setCart(bookDetail)) && toast.success("Cart added");
  };

  const handleBookDetails = (id) => {
    navi(`/books/details/${id}`, { state: { from: from } });
  };

  // const from = location.pathname + location.search;
  return (
    <>
      <Container>
        {/* xs={12}: on phones the link uses the full width and sits at the left edge.
          md={{ span: 10, offset: 2 }}: 
            from tablets up it keeps your original layout, with the link in the right 10 columns. */}
        <Row>
          <Col xs={12} md={{ span: 10, offset: 2 }}>
            <Link
              to={from || "/"}
              style={{ textDecoration: "none", color: "black" }}
              className="hover-text d-inline-block py-2"
            >
              &lt;&lt; Back
            </Link>
          </Col>
        </Row>
        <Row className="g-3 pt-2">
          <Col xs={2} md={2}>
            {/* <Link to={from} style={{ textDecoration: "none", color: "white" }}>
              &lt;&lt; Back
            </Link> */}
          </Col>
          <Col xs={12} md={10} xl={8}>
            <Card className="d-flex flex-column flex-lg-row h-auto">
              {/* <Card.Img
                src={imgPath + "/images/" + imgURL.split("/")[2]}
                style={{
                  width: "auto",
                  height: "100%",
                  objectFit: "contain",
                  flexShrink: 0,
                }}
              /> */}
              <BookCarousel
                style={{
                  width: "auto",
                  height: "100%",
                  objectFit: "contain",
                  flexShrink: 0,
                }}
                imageList={imageList}
              />
              <Card.Body className="d-flex align-items-left flex-column">
                <Card.Text>{availability}</Card.Text>
                <Card.Title>
                  <h2>{title}</h2>
                </Card.Title>
                <Card.Text>by {author}</Card.Text>
                <Card.Text>
                  {" "}
                  {renderStars(averageRating)} {showReview.length} review(s){" "}
                  <br />
                  <Badge bg={availability ? "success" : "danger"} pill>
                    {availability ? "Available" : "Borrowed"}
                  </Badge>
                </Card.Text>
                <Card.Text>
                  Expected Available:{" "}
                  <span style={{ color: "blue" }}>
                    {!availability
                      ? new Date(expectAvailabilityDate).toLocaleDateString(
                          "en-AU",
                        )
                      : "Today"}
                  </span>
                  <br />
                </Card.Text>
                <div className="d-flex justify-content-space gap-5">
                  <Card.Text>
                    <span style={{ color: "gray" }}>Genre:</span>
                    <br />
                    {genre}
                  </Card.Text>
                  <Card.Text>
                    <span style={{ color: "gray" }}>ISBN</span>
                    <br />
                    {isbn}
                  </Card.Text>
                </div>
                <Card.Text style={{ maxWidth: "400px" }}>
                  {description}
                </Card.Text>
                <Card.Text className="d-flex justify-content-left">
                  <Button
                    variant="success"
                    onClick={handleAddToCart}
                    disabled={availability ? false : true}
                  >
                    Borrow Now
                  </Button>
                  {"  "}
                  {/* <Button variant="light">
                    <MdFavoriteBorder /> Save
                  </Button> */}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="pt-5">
          <Col xs={12} md={12}>
            <Tabs
              defaultActiveKey="related"
              id="uncontrolled-tab-example"
              className="mb-3"
            >
              <Tab eventKey="related" title="Related Books">
                <Row xs={1} sm={2} md={3} lg={4} className="g-3 pt-1">
                  {relatedBook.map((book, idx) => (
                    <Col key={idx}>
                      <Card
                        className="book-card h-100"
                        onClick={(e) => handleBookDetails(book._id)}
                      >
                        <Card.Img
                          variant="top"
                          src={imgPath + "/images/" + book.imgURL.split("/")[2]}
                          className="object-fit-cover"
                          style={{
                            aspectRatio: "1/2",
                            objectFit: "contain",
                            maxHeight: "350px",
                            width: "100%",
                          }}
                        />
                        <Card.Body className="p-2">
                          <Card.Title className="fs-6 text-truncate">
                            {book.title}
                          </Card.Title>
                          <Card.Text className="small mb-1">
                            {/* {renderStars(book.averageRating)}{" "}
                            {book.averageRating} <br /> */}
                            <Badge
                              bg={book.availability ? "success" : "danger"}
                              pill
                              className="small"
                            >
                              {book.availability ? "Available" : "Borrowed"}
                            </Badge>
                          </Card.Text>
                          <Button
                            variant="primary"
                            size="sm"
                            disabled={!book.availability}
                          >
                            Borrow
                          </Button>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </Tab>
              <Tab eventKey="review" title="Review">
                {showReview.map((reviewCM) => (
                  <Alert variant="light" className="border-start border-4">
                    <div className="d-flex justify-content-between mb-1">
                      <strong>{reviewCM.userId.fName}</strong>
                      <small className="text-muted">
                        {new Date(reviewCM.createdAt).toLocaleDateString(
                          "en-au",
                        )}
                      </small>
                    </div>
                    <p className="mb-0 small">{reviewCM.reviewMessage}</p>
                    <p className="mb-0 small">{renderStars(reviewCM.rating)}</p>
                  </Alert>
                ))}
                {showReview.length === 0 && (
                  <Alert variant="light" className="border-start border-4">
                    No Review Yet
                  </Alert>
                )}
                {/* <Alert variant="light" className="border-start border-4">
                  <div className="d-flex justify-content-between mb-1">
                    <strong>James T.</strong>
                    <small className="text-muted">1 week ago</small>
                  </div>
                  <p className="mb-0 small">
                    Great condition copy, arrived fast. Highly recommend for a
                    cozy weekend read.
                  </p>
                </Alert> */}
              </Tab>
            </Tabs>
          </Col>
          <Col xs={2}></Col>
        </Row>
      </Container>
    </>
  );
};

export default BookLandingPage;
