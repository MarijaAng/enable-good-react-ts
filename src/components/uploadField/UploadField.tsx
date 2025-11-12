import type { UploadFieldProp } from "../../types/card";
import { Button } from "../button/Button";
import styles from "./UploadField.module.scss";
import { GoDownload } from "react-icons/go";

export const UploadField = ({
  title,
  subtitle,
  description,
  uploadType,
}: UploadFieldProp) => {
  return (
    <div className={styles.uploadContainer}>
      <h2>{title}</h2>
      <h5 className={styles.subtitle}>{subtitle}</h5>
      <p>{description}</p>
      <div className={styles.uploadBox}>
        <p className={styles.uploadIcon}>
          <GoDownload />
        </p>
        <h4>Drag & drop or click to upload</h4>
        <p>{uploadType}</p>
        <Button variant="primary-green">Browse your files</Button>
      </div>
    </div>
  );
};
