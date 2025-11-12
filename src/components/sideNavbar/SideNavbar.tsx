import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import logo from "../../assets/logo-white.png";
import styles from "./SideNavbar.module.scss";
import { Link, NavLink } from "react-router-dom";
import { faCalendarDays, faHouse } from "@fortawesome/free-regular-svg-icons";
import {
  faBorderAll,
  faChartSimple,
  faGraduationCap,
  faNewspaper,
  faSuitcase,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";

const SideNavbarLinks = [
  {
    linkTo: "/welcome",
    icon: faHouse,
  },
  {
    linkTo: "/currentProjects",
    icon: faSuitcase,
  },
  {
    linkTo: "/calendar",
    icon: faCalendarDays,
  },
  {
    linkTo: "/matchmaking-hub",
    icon: faUsers,
  },
  {
    linkTo: "/explore",
    icon: faBorderAll,
  },
  {
    linkTo: "/learning-hub",
    icon: faGraduationCap,
  },
  {
    linkTo: "/impact-reporting",
    icon: faNewspaper,
  },
  { linkTo: "/statistics", icon: faChartSimple },
];

export const SideNavbar = () => {
  return (
    <div className={styles.sideNavbar}>
      <div>
        <Link to={"/"}>
          <div className={styles.logo}>
            <img src={logo} alt="logo" />
          </div>
        </Link>

        <ul className={styles.navLinks}>
          {SideNavbarLinks.map((link, index) => (
            <li key={index}>
              <NavLink
                to={link.linkTo}
                style={({ isActive }) => {
                  return {
                    borderBottom: isActive ? "2px solid #fff" : "none",
                  };
                }}
              >
                {<FontAwesomeIcon icon={link.icon} />}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
      <NavLink to="/userAccount" className={styles.userProfile}>
        <img src="/images/authUser.png" alt="auth user" />
      </NavLink>
    </div>
  );
};
