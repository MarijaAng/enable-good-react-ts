import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button } from "../../button/Button";
import { SectionSplit } from "../../sectionSplit/SectionSplit";
import styles from "./ProfileBanner.module.scss";
import { faCalendarDays } from "@fortawesome/free-regular-svg-icons";
import { Link, useParams } from "react-router-dom";
import { useDataStore } from "../../../store/useDataStore";

const achievementNumbers = [
  {
    number: "1256",
    field: "Followers",
  },
  {
    number: "156",
    field: "Partners",
  },
  {
    number: "322",
    field: "Projects",
  },
  {
    number: "93%",
    field: "Local stafff",
  },
  {
    number: "25M",
    field: "People supported",
  },
  {
    number: "100+",
    field: "Countries",
  },
];

const sdGoals = [
  "Human Rights",
  "Environment",
  "Climate Justice",
  "Education",
  "Food Security",
];

export const ProfileBanner = () => {
  const { id } = useParams<{ id: string }>();
  const companies = useDataStore((s) => s.companies);
  const company = companies.find((p) => p.id === id);

  return (
    <div className={styles.bannerInner}>
      <SectionSplit
        ratio="30-70"
        left={
          <>
            <div className="roundedImage">
              <img src={company?.imageUrl} alt={company?.name} />
            </div>
            <p className={styles.description}>{company?.longDescription}</p>
            <div className={styles.availability}>
              <p>Check availability</p>

              <Button
                variant="primary-green"
                radius="full"
                padding="padding-sm"
              >
                <FontAwesomeIcon icon={faCalendarDays} />
              </Button>
            </div>
            <div className={styles.buttonsActions}>
              <Link to={`/partnershipRequest/${company?.id}`}>
                <Button variant="primary-green">Contact</Button>
              </Link>
              <Button variant="outline-green">Follow</Button>
            </div>
          </>
        }
        right={
          <>
            <div className={styles.achievmentsContainer}>
              {achievementNumbers.map((achievment, index) => (
                <div key={index} className={styles.achievment}>
                  <p className={styles.achievmentNumber}>{achievment.number}</p>
                  <p className={styles.achievmentField}>{achievment.field}</p>
                </div>
              ))}
            </div>
            <div className={styles.sgGoalsContainer}>
              {sdGoals.map((goal, index) => (
                <p className={styles.sgGoal} key={index}>
                  {goal}
                </p>
              ))}
            </div>
          </>
        }
        leftClassName={styles.leftInner}
        rightClassName={styles.rightInner}
      />
    </div>
  );
};
