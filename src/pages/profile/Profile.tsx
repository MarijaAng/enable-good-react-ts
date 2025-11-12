import { Outlet } from "react-router-dom";
import { ProfileBanner } from "../../components/profile/profileBanner/ProfileBanner";
import { ProfileNavigation } from "../../components/profile/profileNavigation/ProfileNavigation";
import styles from "./Profile.module.scss";

export const Profile = () => {
  return (
    <div className="container">
      <div className={styles.profile}>
        <ProfileBanner />
        <ProfileNavigation />
        <Outlet />
      </div>
    </div>
  );
};
