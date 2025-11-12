import { NavLink, useParams } from "react-router-dom";
import styles from "./ProfileNavigations.module.scss";
import { Card } from "../../card/Card";
import { useAuthStore } from "../../../store/useAuthStore";

export const ProfileNavigation = () => {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated } = useAuthStore();

  const navLinks = [
    { linkTo: `/profile/${id}`, pageName: "Our Work" },
    { linkTo: `/profile/${id}/partners`, pageName: "Partners" },
    { linkTo: `/profile/${id}/projects`, pageName: "Projects" },
    { linkTo: `/profile/${id}/newsStories`, pageName: "News & Stories" },
    { linkTo: `/profile/${id}/aboutUs`, pageName: "About Us" },
  ];

  return (
    <Card className={styles.profileNavigation} color="#000">
      <ul>
        {navLinks.map((link) => {
          return (
            <li
              key={link.linkTo}
              className={isAuthenticated ? "" : styles.disabledLink}
            >
              {isAuthenticated ? (
                <NavLink
                  to={link.linkTo}
                  className={({ isActive }) =>
                    isActive ? styles.activeLink : ""
                  }
                >
                  {link.pageName}
                </NavLink>
              ) : (
                <span>{link.pageName}</span>
              )}
            </li>
          );
        })}
      </ul>
    </Card>
  );
};
