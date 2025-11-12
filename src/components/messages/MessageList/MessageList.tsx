import { useDataStore } from "../../../store/useDataStore";
import styles from "./MessageList.module.scss";

export default function MessageList() {
  const { companies } = useDataStore();

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Messages</h2>
      <div className={styles.list}>
        {companies.map((company, index) => (
          <div key={index} className={styles.item}>
            <div className={styles.user}>
              <div className="roundedImageSmall">
                <img src={`${company.imageUrl}`} />
              </div>
              <div className={styles.info}>
                <strong>{company.name}</strong>
              </div>
            </div>
            <p>{company.shortDescription}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
