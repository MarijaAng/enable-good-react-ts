import { Outlet } from "react-router-dom";
import { Card } from "../../components/card/Card";
import { SectionSplit } from "../../components/sectionSplit/SectionSplit";
import { UserAccountNavigation } from "../../components/userAccount/userAccountNavigation/UserAccountNavigation";
import styles from "./UserAccount.module.scss";

export const UserAccount = () => {
  return (
    <SectionSplit
      ratio="30-70"
      left={
        <>
          <Card className={styles.cardHeight}>
            <UserAccountNavigation />
          </Card>
        </>
      }
      right={
        <>
          <Card className={`${styles.cardInner} ${styles.cardHeight}`}>
            <Outlet />
          </Card>
        </>
      }
    />
  );
};
