import styles from "./Banner.module.scss";
import { Button } from "../button/Button";
import logo from "../../assets/logo.png";

export const Banner = () => {
  return (
    <div style={{ backgroundColor: "var(--color-bg-secondary)" }}>
      <div className={`container ${styles.banner}`}>
        <div className={styles.left}>
          <h1 className={styles.title}>Creating Pathways for Impact</h1>
          <p>
            Connecting Organizations with impactful projects. Build partnerships
            that create lasting change in communities worldwide.
          </p>
          <div className={styles.buttons}>
            <Button variant="primary-green">Find your next partner</Button>
            <Button variant="outline-green">Learn More</Button>
          </div>
          <p className={styles.subtext}>
            Join 500+ organizations already making an impact
          </p>
        </div>
        <div className={styles.right}>
          <img src={logo} alt="Logo" />
        </div>
      </div>
    </div>
  );
};
