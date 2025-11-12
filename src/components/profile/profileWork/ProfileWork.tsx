import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Card } from "../../card/Card";
import styles from "./ProfileWork.module.scss";
import { faCheckCircle } from "@fortawesome/free-regular-svg-icons";
import { useAuthStore } from "../../../store/useAuthStore";
import { Join } from "../../joinSection/Join";

const sdGoalsCards = [
  {
    title: "HUMAN RIGHTS",
    description:
      "We advocate for social justice and inclusive policies that uphold human dignity, protect vulnerable populations, and ensure equitable access to resources.",
    bgColor: "var(--color-green)",
    color: "#fff",
  },
  {
    title: "ENVIRONMENT",
    description:
      "We support communities in building resilience to climate change, conserving ecosystems, and promoting sustainable practices through local innovation.",
    bgColor: "var(--color-bg-secondary)",
    color: "#000",
  },
  {
    title: "CLIMATE JUSTICE",
    description:
      "Climate change affects the most vulnerable first. We work to ensure that marginalized communities have a voice in climate decisions and access to adaptation resources.",
    bgColor: "var(--color-mint)",
    color: "#000",
  },
  {
    title: "EDUCATION",
    description:
      "From early childhood learning to adult literacy, we create access to quality education that empowers people to change their futures.",
    bgColor: "var(--color-yellow-light)",
    color: "#000",
  },
  {
    title: "FOOD SECURTY",
    description:
      "We tackle hunger by promoting sustainable agriculture, improving nutrition, and strengthening food systems in crisis-affected regions.",
    bgColor: "var(--color-coral)",
    color: "#fff",
  },
  {
    title: "HELTH & WELLBEING",
    description:
      "We provide essential health services, reproductive care, and hygiene education, focusing on the unique needs of women and children.",
    bgColor: "var(--color-blue)",
    color: "#fff",
  },
];

const testimonials = [
  {
    imageUrl: "/images/videoPerson.png",
    testimonial:
      "“CARE helped me start my own small farm and feed my family after the floods. I never thought I could become a provider again.”",
    name: "Fatima, CARE beneficiary in Mozambique",
  },
  {
    imageUrl: "/images/videoPerson1.png",
    testimonial:
      "“Before CARE arrived, we had no access to clean water. Now, not only do we have a well in our village, but we also know how to maintain it. It changed our daily life.”",
    name: "Samuel, community member in northern India",
  },
];

export const ProfileWork = () => {
  const { isAuthenticated } = useAuthStore();

  return (
    <div className={styles.profileWork}>
      <div>
        <div className="sectionTitle">
          <h1>Our Key Focus Areas</h1>
          <p>
            We work across diverse sectors to address the root causes of poverty
            and create lasting change.
          </p>
        </div>
        <div className={styles.sdGoalsCardsContainer}>
          {sdGoalsCards.map((goal) => (
            <Card
              backgroundColor={`${goal.bgColor}`}
              color={`${goal.color}`}
              className={styles.card}
              key={goal.title}
            >
              <div className="cardBody">
                <h1>{goal.title}</h1>
                <p>{goal.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
      <div className={styles.indicators}>
        <Card backgroundColor="var(--color-blue)" color="#fff">
          <div className="cardBody">
            <h2>Key Performance Indicators</h2>
            <div className={styles.item}>
              <FontAwesomeIcon
                icon={faCheckCircle}
                color="var(--color-yellow)"
                fontSize={"1.5rem"}
              />
              <div>
                <h3>Women-led initiatives supported</h3>
                <small>
                  78% of our development programs are led or co-designed by
                  women in local communities.
                </small>
              </div>
            </div>
            <div className={styles.item}>
              <FontAwesomeIcon
                icon={faCheckCircle}
                color="var(--color-yellow)"
                fontSize={"1.5rem"}
              />
              <div>
                <h3>Access to essential services</h3>
                <small>
                  Over 12 million people gained access to clean water,
                  healthcare, or education in the past year.
                </small>
              </div>
            </div>
            <div className={styles.item}>
              <FontAwesomeIcon
                icon={faCheckCircle}
                color="var(--color-yellow)"
                fontSize={"1.5rem"}
              />
              <div>
                <h3>Local partnerships established</h3>
                <small>
                  CARE collaborates with 1,250+ local organizations to ensure
                  sustainable, community-driven impact.
                </small>
              </div>
            </div>
          </div>
        </Card>
      </div>
      {isAuthenticated ? (
        <div className={styles.testimonials}>
          <div className="sectionTitle">
            <h1>Voices from the Field</h1>
            <p>
              Stories and testimonials from the people and communities at the
              heart of our mission.
            </p>
          </div>
          <div className={styles.testimonialsContainer}>
            {testimonials.map((item, index) => (
              <div className={styles.testimonial} key={index}>
                <div className={styles.imageContainer}>
                  <img src={item.imageUrl} alt="Person testimonial" />
                </div>
                <div className={styles.content}>
                  <p>{item.testimonial}</p>
                  <b>{`-${item.name}`}</b>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <Join
          title="To see more, join our community"
          subtitle="Or just curious how you can team up for good? Let's explore what's possible - together"
        />
      )}
    </div>
  );
};
