import Slider from "react-slick";
import { Box } from "@mui/material";
import styles from "./Testimonials.module.scss";
import { TestimonialsData } from "../../data/cardsData";
import { SectionSplit } from "../sectionSplit/SectionSplit";
import { SectionLayout } from "../sectionLayout/SectionLayout";

export const Testimonials = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <SectionLayout
      title="What our Partners Say"
      subtitle="Hear from companies and NGOSs that have sreated meaningful impact through Enable Good"
    >
      <Slider {...settings}>
        {TestimonialsData.map((testimonial) => (
          <Box
            key={testimonial.id}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyItems: "center",
              minHeight: "300px",
            }}
          >
            <SectionSplit
              ratio="70-30"
              left={
                <div className={styles.leftLayoutInner}>
                  <h2>{testimonial.shortTitle}</h2>
                  <p>{testimonial.description}</p>
                  <div className={styles.testimonialUser}>
                    <div className="roundedImageSmall">
                      <img src={testimonial.imageUrl} alt={testimonial.name} />
                    </div>
                    <p
                      className={styles.userInfo}
                    >{`${testimonial.name}, ${testimonial.location}`}</p>
                  </div>
                </div>
              }
              right={
                <div className={styles.matchingRate}>
                  <p className={styles.rate}>{testimonial.matchingRate} %</p>
                  <p>Matching Rate</p>
                </div>
              }
              rightClassName={styles.backgroundDecoration}
              leftClassName={styles.leftLayout}
            />
          </Box>
        ))}
      </Slider>
    </SectionLayout>
  );
};
