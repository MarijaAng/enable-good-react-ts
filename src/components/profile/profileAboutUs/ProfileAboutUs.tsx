import styles from "./ProfileAboutUs.module.scss";
import { SectionSplit } from "../../sectionSplit/SectionSplit";
import { Card } from "../../card/Card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-regular-svg-icons";
import { useParams } from "react-router-dom";
import { useDataStore } from "../../../store/useDataStore";

export const ProfileAboutUs = () => {
  const { id } = useParams();
  const companies = useDataStore((s) => s.companies);
  const company = companies.find((c) => c.id === id);

  return (
    <>
      <SectionSplit
        ratio="50-50"
        left={
          <>
            <h1>Who We Are</h1>
            <p>{company?.longDescription}</p>
          </>
        }
        right={
          <>
            <h1> Our Vision</h1>
            <p>{company?.vision}</p>
          </>
        }
      />
      <div className={styles.imageContainer}>
        <img src="/images/imageLibrary1.png" alt="Library image" />
      </div>
      <SectionSplit
        ratio="50-50"
        left={
          <Card
            backgroundColor="var(--color-yellow-light)"
            className={styles.cardHeight}
          >
            <div className="cardBody">
              <h2>Our Mission</h2>
              <p>
                To save lives, defeat poverty, and achieve social justice by:
              </p>
              <div>
                <div className={styles.mission}>
                  <FontAwesomeIcon icon={faCheckCircle} fontSize={"1.5rem"} />
                  <p>
                    Responding to humanitarian emergencies with speed and
                    compassion
                  </p>
                </div>
                <div className={styles.mission}>
                  <FontAwesomeIcon icon={faCheckCircle} fontSize={"1.5rem"} />
                  <p>Supporting community-led development projects</p>
                </div>
                <div className={styles.mission}>
                  <FontAwesomeIcon icon={faCheckCircle} fontSize={"1.5rem"} />
                  <p>Empowering women and girls as agents of change</p>
                </div>
                <div className={styles.mission}>
                  <FontAwesomeIcon icon={faCheckCircle} fontSize={"1.5rem"} />
                  <p>
                    Promoting resilience, education, and sustainable livelihoods
                  </p>
                </div>
              </div>
            </div>
          </Card>
        }
        right={
          <Card
            backgroundColor="var(--color-mint)"
            className={styles.cardHeight}
          >
            <div className="cardBody">
              <h2>Our Core Values</h2>
              <p>
                <b>Respect</b> - We believe in the inherent dignity and worth of
                every individual.
              </p>
              <p>
                <b>Commitment</b> – We are dedicated to making a lasting
                difference.
              </p>
              <p>
                <b>Integrity</b> – We act honestly, responsibly, and
                transparently in all we do.
              </p>
              <p>
                <b>Empowerment</b> – We invest in people to lead their own
                futures.
              </p>
            </div>
          </Card>
        }
      />

      <div>
        <h1>Our History</h1>
        <p>
          CARE was founded in 1945, in the aftermath of World War II, when 22
          American organizations came together to send lifesaving food
          relief—called “CARE Packages”—to war survivors in Europe. What started
          as a compassionate emergency response quickly grew into a global
          movement. Over the decades, CARE expanded its mission beyond relief,
          evolving into a leading force for long-term development, gender
          equity, and social justice. From crisis response in conflict zones to
          sustainable agriculture and girls’ education, our work adapts to meet
          the world’s most pressing challenges. Today, CARE remains grounded in
          its founding spirit of solidarity—working hand in hand with
          communities to build a future where all people can thrive.
        </p>
      </div>
      <div className={styles.imageContainer}>
        <img src="/images/imageLibrary2.png" alt="Library image" />
      </div>
    </>
  );
};
