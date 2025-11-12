import styles from "./ProfileNewsStories.module.scss";
import { Card } from "../../card/Card";
import { SectionSplit } from "../../sectionSplit/SectionSplit";

const sdGoals = [
  "Human Rights",
  "Environment",
  "Climate Justice",
  "Education",
  "Food Security",
];

export const ProfileNewsStories = () => {
  return (
    <>
      <div>
        <h1>Stay Informed, Stay Inspired</h1>
        <p>
          Discover how CARE is making a difference around the world—one story at
          a time. From frontline updates to personal journeys of resilience,
          this is where you’ll find the voices, victories, and vital work
          shaping a more just future.
        </p>
      </div>
      <Card
        backgroundColor="var(--color-yellow-light)"
        className={styles.NewsStoriesCard}
      >
        <SectionSplit
          ratio="50-50"
          left={
            <>
              <h4>Featured Story</h4>
              <h1>
                “From Crisis to Classroom: Rebuilding Hope Through Education in
                Lebanon”
              </h1>
              <p>
                After losing her home and access to school during the crisis,
                12-year-old Amira is now back in class thanks to a
                CARE-supported learning center. Her dream of becoming a teacher
                lives on.
              </p>
              <p className={styles.readMoreButton}>Read More</p>
            </>
          }
          right={<img src="/images/imageLibrary1.png" />}
          rightClassName={styles.rightInner}
          leftClassName={styles.leftInner}
        />
      </Card>
      <div className={styles.sgGoalsContainer}>
        {sdGoals.map((goal, index) => (
          <p className={styles.sgGoal} key={index}>
            {goal}
          </p>
        ))}
      </div>
    </>
  );
};
