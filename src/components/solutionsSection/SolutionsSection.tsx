import styles from "./SolutionsSection.module.scss";
import { Card } from "../card/Card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-regular-svg-icons";
import clsx from "clsx";
import { Button } from "../button/Button";
import { SectionLayout } from "../sectionLayout/SectionLayout";

export const SolutionsSection = () => {
  return (
    <div style={{ backgroundColor: "var(--color-bg-secondary)" }}>
      <SectionLayout
        title="Powerful Solutions for NGOs and Companies"
        subtitle=" We provide tailored platforms for both non-profits seeking support
            and companies looking to make a difference."
      >
        <div className={styles.cardsContainer}>
          <Card backgroundColor="var(--color-green)" color="#ffff">
            <div className="cardBody">
              <h1 style={{ color: "#ffff" }}>FOR NGOs & NON PROFITS</h1>
              <ul>
                <li>
                  <FontAwesomeIcon icon={faCheckCircle} />
                  Project Showcase
                </li>
                <li>
                  <FontAwesomeIcon icon={faCheckCircle} />
                  Resource Access
                </li>
                <li>
                  <FontAwesomeIcon icon={faCheckCircle} />
                  Impact Measurement
                </li>
                <li>
                  <FontAwesomeIcon icon={faCheckCircle} />
                  Partner Matching
                </li>
              </ul>
              <div className={clsx("buttonWrapper", "right")}>
                <Button variant="primary-yellow">Learn More</Button>
              </div>
            </div>
          </Card>
          <Card backgroundColor="var(--color-blue)" color="#ffff">
            <div className="cardBody">
              <h1 style={{ color: "#ffff" }}>FOR COMPANIES</h1>
              <ul>
                <li>
                  <FontAwesomeIcon icon={faCheckCircle} />
                  Project Showcase
                </li>
                <li>
                  <FontAwesomeIcon icon={faCheckCircle} />
                  Impact Reporting
                </li>
                <li>
                  <FontAwesomeIcon icon={faCheckCircle} />
                  Employee Engagement
                </li>
                <li>
                  <FontAwesomeIcon icon={faCheckCircle} />
                  Brand Recognition
                </li>
              </ul>
              <div className={clsx("buttonWrapper", "right")}>
                <Button variant="primary-yellow">Learn More</Button>
              </div>
            </div>
          </Card>
        </div>
      </SectionLayout>
    </div>
  );
};
