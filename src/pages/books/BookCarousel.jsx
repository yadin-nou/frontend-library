import { useState } from "react";
import Carousel from "react-bootstrap/Carousel";

import home_b1 from "../../assets/images/home_b1.jpg";
import home_b2 from "../../assets/images/home_b2.jpg";
import home_b3 from "../../assets/images/home_b3.jpg";

const BookCarousel = ({ imageList }) => {
  const [index, setIndex] = useState(0);
  const imgPath =
    import.meta.env.VITE_SERVER_URL || "https://dxarrq58gv8t9.cloudfront.net";
  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };
  return (
    <div>
      <Carousel
        className="book_carousel"
        activeIndex={index}
        onSelect={handleSelect}
      >
        {imageList.map((img, key) => (
          <Carousel.Item>
            <img
              src={imgPath + "/images/" + img.split("/")[2]}
              alit={"Slide" + key}
            />
          </Carousel.Item>
        ))}

        {/* <Carousel.Item>
          <img src={home_b2} alit="Second slide" />
        </Carousel.Item>
        <Carousel.Item>
          <img src={home_b3} alit="Third slide" />
        </Carousel.Item> */}
      </Carousel>
    </div>
  );
};

export default BookCarousel;
