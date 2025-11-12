import styles from "./ReviewsQualification.module.scss";

const data = [
  { name: "Negative", value: 16, color: "#E57373" },
  { name: "Neutral", value: 45, color: "#FFEB3B" },
  { name: "Positive", value: 2113, color: "#4CAF50" },
];

export default function ReviewsQualification() {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <p className={styles.title}>Community</p>
        <h3>Reviews qualification</h3>
      </div>

      <div className={styles.valuesContainer}>
        <div className={styles.negative}></div>
        <div className={styles.neutral}></div>
        <div className={styles.positive}></div>
      </div>

      <div className={styles.legend}>
        {data.map((d) => (
          <div key={d.name} className={styles.legendItem}>
            <span
              className={styles.dot}
              style={{ backgroundColor: d.color }}
            ></span>
            <span>{d.name}</span>
            <strong>{d.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
