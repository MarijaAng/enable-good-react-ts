import { Link } from "react-router-dom";
import styles from "./Navbar.module.scss";
import enablegood from "../../assets/enablegood.png";
import { Button } from "../button/Button";
import { NavLink, useLocation } from "react-router";
import { useAuthStore } from "../../store/useAuthStore";

export const Navbar = () => {
  let location = useLocation();
  const { isAuthenticated } = useAuthStore();

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <NavLink to="/">
          <img src={enablegood} alt="EnableGood Logo" />
        </NavLink>
      </div>
      <ul className={styles.navLinks}>
        <li>
          <NavLink
            to="/learning-hub"
            style={({ isActive }) => {
              return {
                borderBottom: isActive ? "2px solid black" : "none",
              };
            }}
          >
            Learning Hub
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/impact-reporting"
            style={({ isActive }) => {
              return {
                borderBottom: isActive ? "2px solid black" : "none",
              };
            }}
          >
            Impact Reporting
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/explore"
            style={({ isActive }) => {
              return {
                borderBottom: isActive ? "2px solid black" : "none",
              };
            }}
          >
            Explore
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about-us"
            style={({ isActive }) => {
              return {
                borderBottom: isActive ? "2px solid black" : "none",
              };
            }}
          >
            About Us
          </NavLink>
        </li>
      </ul>
      {isAuthenticated ? (
        <NavLink to="/welcome" className={styles.userProfile}>
          <img src="/images/authUser.png" alt="auth user" />
        </NavLink>
      ) : (
        <div className={styles.actions}>
          <Link to="/login">
            <Button variant="outline-blue">Sign in</Button>
          </Link>
          {location.pathname != "/onboarding" && (
            <Link to="/onboarding">
              <Button variant="primary-blue">Join now</Button>
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};
