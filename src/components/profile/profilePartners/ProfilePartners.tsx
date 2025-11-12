import React from "react";
import { ImageLibrary } from "../imageLibrary/ImageLibrary";
import styles from "./ProfilePartners.module.scss";

export const ProfilePartners = () => {
  return (
    <div>
      <div className={styles.partners}>
        <img src="/images/companies.png" alt="companies" />
      </div>
      <ImageLibrary />
    </div>
  );
};
