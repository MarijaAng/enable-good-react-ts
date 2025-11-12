import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "./SectionHeader.module.scss";
import { faBell, faMessage } from "@fortawesome/free-regular-svg-icons";
import type React from "react";
import { Link } from "react-router-dom";

interface SectionHeaderProps {
  title: string;
  children: React.ReactNode;
}

export const SectionHeader = ({ title, children }: SectionHeaderProps) => {
  return (
    <div>
      <div className={styles.sectionHeader}>
        <h2>{title}</h2>
        <div className={styles.icons}>
          <FontAwesomeIcon icon={faBell} />
          <Link to="/messages">
            <FontAwesomeIcon icon={faMessage} />
          </Link>
        </div>
      </div>
      <div className={styles.childStyle}>{children}</div>
    </div>
  );
};
