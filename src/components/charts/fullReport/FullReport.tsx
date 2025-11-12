import styles from "./FullReport.module.scss";

export const FullReport = () => {
  return (
    <div className={styles.cardInner}>
      <h2>See full report</h2>
      <p>
        Download a full report of all statistics from the previous year in any
        format that suits your needs
      </p>
      <p className={styles.button}>Download</p>
    </div>
  );
};
