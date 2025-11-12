import { Link, NavLink, useNavigate } from "react-router-dom";
import { Button } from "../../button/Button";
import styles from "./UserAccountNavigation.module.scss";
import { useAuthStore } from "../../../store/useAuthStore";

const NavigationLinks = [
  {
    linkTo: "/userAccount",
    pageName: "User Info",
  },
  {
    linkTo: "/userAccount/userPayment",
    pageName: "Payment",
  },
];

export const UserAccountNavigation = () => {
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className={styles.userAccountNavigation}>
      <div className={styles.header}></div>
      <div className={styles.content}>
        <div className={`roundedImage ${styles.imagePosition}`}>
          <img src="/images/aboutOffer.png" alt="User Image" />
        </div>
        <div className={styles.buttonsActions}>
          <Button variant="primary-green">Upload photo</Button>
          <Button variant="outline-blue">Delete photo</Button>
        </div>
        <div className={styles.sectionDivider}></div>
        <Link to="/userAccount/verification">
          <Button variant="primary-yellow"> Verify Now</Button>
        </Link>
        <ul className={styles.navigation}>
          {NavigationLinks.map((link, index) => (
            <NavLink
              key={index}
              to={link.linkTo}
              style={({ isActive }) => {
                return {
                  backgroundColor: isActive ? "var(--color-green)" : "none",
                };
              }}
            >
              <li>{link.pageName}</li>
            </NavLink>
          ))}
        </ul>
      </div>
      <div className={styles.logOutButton}>
        <Button variant="primary-green" onClick={handleLogout}>
          Log out
        </Button>
      </div>
    </div>
  );
};
