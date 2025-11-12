import styles from "./Footer.module.scss";
import enablegood from "../../assets/enablegood.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";

export const Footer = () => {
  return (
    <div style={{ backgroundColor: "var(--color-bg-secondary)" }}>
      <div className={`container ${styles.footer}`}>
        <div className={styles.logo}>
          <img src={enablegood} alt="EnableGood Logo" />
        </div>
        <div className={styles.rights}>
          <p>&copy; 2025 Enable Good - All Rights Reserved.</p>
          <div className={styles.terms}>
            <p>terms</p>
            <p>privacy</p>
            <p>cookies</p>
          </div>
        </div>
        <div className={styles.socialMedias}>
          <FontAwesomeIcon icon={faFacebook} className={styles.icon} />
          <FontAwesomeIcon icon={faLinkedin} className={styles.icon} />
          <FontAwesomeIcon icon={faInstagram} className={styles.icon} />
        </div>
      </div>
    </div>
  );
};
