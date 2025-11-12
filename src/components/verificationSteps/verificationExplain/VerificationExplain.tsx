import { Button } from "../../button/Button";
import { SectionSplit } from "../../sectionSplit/SectionSplit";
import { Bagdes } from "./Bagdes";
import { Explain } from "./Explain";
import styles from "./VerificationExplain.module.scss";
import { Link } from "react-router-dom";

export const VerificationExplain = () => {
  return (
    <>
      <SectionSplit
        ratio="70-30"
        left={<Explain />}
        right={<Bagdes />}
        rightClassName={styles.badgesLayout}
        leftClassName={styles.explainLayout}
      />
      <Link to="/userAccount/verification/steps">
        <Button padding="padding-ulg" variant="primary-green">
          Start Now
        </Button>
      </Link>
    </>
  );
};
