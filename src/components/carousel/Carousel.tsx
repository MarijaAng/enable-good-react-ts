import Slider from "react-slick";
import { Box } from "@mui/material";
import { useDataStore } from "../../store/useDataStore";
import styles from "./Carousel.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";

interface ArrowProps {
  onClick?: () => void;
}

interface CarouselProps {
  setActiveIndex: (index: number) => void;
}

const NextArrow = ({ onClick }: ArrowProps) => (
  <div className={styles.nextArrowPosition} onClick={onClick}>
    <div>
      <div className={styles.arrowStyle}>
        <FontAwesomeIcon icon={faChevronRight} style={{ fontSize: "1.5rem" }} />
      </div>
      <p>Swipe right</p>
    </div>
  </div>
);

const PrevArrow = ({ onClick }: ArrowProps) => (
  <div className={styles.prevArrowPosition} onClick={onClick}>
    <div>
      <div className={styles.arrowStyle}>
        <FontAwesomeIcon icon={faChevronLeft} style={{ fontSize: "1.5rem" }} />
      </div>
      <p>Swipe left</p>
    </div>
  </div>
);

export const Carousel = ({ setActiveIndex }: CarouselProps) => {
  const companies = useDataStore((s) => s.companies);

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    afterChange: (index: number) => setActiveIndex(index),
  };

  return (
    <Box sx={{ width: "80%", margin: "0 auto", position: "relative" }}>
      <Slider {...settings}>
        {companies.map((company) => (
          <Box
            key={company.id}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyItems: "center",
            }}
          >
            <div className="roundedImageBig">
              <img src={company.imageUrl} alt={company.name} />
            </div>
          </Box>
        ))}
      </Slider>
    </Box>
  );
};
