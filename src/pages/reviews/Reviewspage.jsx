import { useEffect } from "react";
import { Alert, Button, Pagination, Table } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { renderStars } from "../../utils/starRating";
import {
  deleteReviewAction,
  getAllReviewAction,
  updateApproveReviewAction,
} from "../../features/review/reviewAction";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";
import usePagination from "../../hooks/usePagination";

const Reviewspage = () => {
  const review = useSelector((state) => state.reviewInfo.reviews);
  const { user } = useSelector((state) => state.userInfo);
  const dispatch = useDispatch();
  const location = useLocation();
  const imgPath =
    import.meta.env.VITE_SERVER_URL || "https://dxarrq58gv8t9.cloudfront.net";
  // const path = location.pathname.split("/").at(-1);
  const navi = useNavigate();
  const isAdmin = user?.role === "admin";

  const { currentData, currentPage, totalPages, handlePagination } =
    usePagination(review, 5);

  const handleDeleteReview = async (_id) => {
    const conf = confirm("Are you sure want to delete this Review?");
    if (conf) {
      const { status, message } = await deleteReviewAction({ _id });
      if (status === "success") dispatch(getAllReviewAction(isAdmin));
      toast.success(message);
    } else {
      toast.error(message);
    }
  };
  const handleBookLandingPage = (bookId) => {
    const linkDetaail = "/books/details/" + bookId;
    navi(linkDetaail, { state: { from: location.pathname } });
    //<Navigate to={linkDetaail} state={{ from: "/user/books" }} replace />;
  };

  const handleUpdateApprove = async (_id, isApproved) => {
    try {
      console.log(_id, isApproved);
      const pendingResponse = updateApproveReviewAction({
        _id,
        isApproved,
      });

      toast.promise(pendingResponse, { pending: "Please wait...." });
      const result = await pendingResponse;
      console.log("PATCH RESPONSE:", result);

      if (result?.status === "success") {
        toast.success(result.message);
        //console.log("Dispatching GET reviews...");
        await dispatch(getAllReviewAction(isAdmin));
      } else {
        //toast.warning(result.message);
        //Request failed with status code 304

        console.error("PATCH failed:", result);
        await dispatch(getAllReviewAction(isAdmin));
      }
    } catch (error) {
      console.error("Approval error:", error);
      await dispatch(getAllReviewAction(isAdmin));
      toast.error("Something went wrong!");
    }
  };

  useEffect(() => {
    dispatch(getAllReviewAction(isAdmin));
  }, [dispatch, isAdmin]);
  return (
    <div>
      <h3>All Reviews</h3>
      <Table
        striped
        bordered
        hover
        responsive
        className="mb-0 align-middle text-center table-spaced"
        style={{ minWidth: "450px" }}
      >
        <thead className="bg-light">
          <tr>
            <th className="d-none d-md-table-cell">#</th>
            <th>Book</th>
            <th>Review</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {currentData.length > 0 ? (
            currentData.map((rew, k) => (
              <tr key={k + 1}>
                <td className="d-none d-md-table-cell">{k + 1}</td>
                <td
                  onClick={() => handleBookLandingPage(rew.bookId?._id)}
                  style={{ cursor: "pointer" }}
                >
                  {rew.bookId?.title}
                  <br />
                  <img
                    src={
                      imgPath + "/images/" + rew.bookId?.imgURL.split("/")[2]
                    }
                    alt={rew.bookId?.title}
                    style={{ width: 50 }}
                  />
                </td>
                <td className="text-start">
                  User: {rew.userId?.fName} ({rew.userId?.role})
                  <br />
                  Status:{" "}
                  {rew.isApproved ? (
                    <span style={{ color: "green" }}>Approved</span>
                  ) : (
                    <span style={{ color: "red" }}>Not Approved</span>
                  )}{" "}
                  <br />
                  Title:{rew.title}
                  <br />
                  Message: {rew.reviewMessage}
                  <br />
                  Rating: {renderStars(rew.rating)}
                  <br />
                  <Button
                    variant="danger"
                    size="sm"
                    className="mt-2"
                    onClick={() => handleDeleteReview(rew._id)}
                  >
                    Delete
                  </Button>
                </td>
                <td>
                  {rew.isApproved ? (
                    <Button
                      variant="success"
                      onClick={() =>
                        handleUpdateApprove(rew._id, !rew.isApproved)
                      }
                    >
                      Approved
                    </Button>
                  ) : (
                    <Button
                      variant="warning"
                      onClick={() =>
                        handleUpdateApprove(rew._id, !rew.isApproved)
                      }
                    >
                      Not Approved
                    </Button>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4}>
                <Alert variant="warning">No Review Avaiable</Alert>
              </td>
            </tr>
          )}
        </tbody>
      </Table>
      <div className="d-flex justify-content-md-evenly pt-2">
        <Pagination size="sm" className="mb-0">
          <Pagination.Prev
            disabled={currentPage === 1}
            onClick={() => handlePagination(currentPage - 1)}
          />

          {Array.from({ length: totalPages }, (_, index) => (
            <Pagination.Item
              key={index + 1}
              active={currentPage === index + 1}
              onClick={() => handlePagination(index + 1)}
            >
              {index + 1}
            </Pagination.Item>
          ))}

          <Pagination.Next
            disabled={currentPage === totalPages || totalPages === 0}
            onClick={() => handlePagination(currentPage + 1)}
          />
        </Pagination>
      </div>
    </div>
  );
};

export default Reviewspage;
