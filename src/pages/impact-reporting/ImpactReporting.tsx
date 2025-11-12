import { Button } from "../../components/button/Button";
import { Card } from "../../components/card/Card";
import { Filter } from "../../components/filter/Filter";
import { impactReportingCards } from "../../data/cardsData";
import { useAuthStore } from "../../store/useAuthStore";
import styles from "./ImpactReporting.module.scss";

export const ImpactReporting = () => {
  const { isAuthenticated } = useAuthStore();
  return (
    <div className={`container ${styles.sectionLayout}`}>
      <div className={isAuthenticated ? "" : `sectionTitle`}>
        {!isAuthenticated && <h2>Impact reports</h2>}
        <p className={styles.subtitle}>
          Take a look at Take a look at all the <b>Good</b> we are doing
          together
        </p>
      </div>
      {isAuthenticated && <Filter />}
      <p className={styles.title}>This is our Impact</p>
      <div className={styles.cardsContainer}>
        {impactReportingCards.map((card, index) => (
          <Card backgroundColor="var(--color-mint)" key={index}>
            <div className={styles.cardInner}>
              <p>{card.title}</p>
              <div className={styles.cardImage}>
                <img src={card.imageUrl} alt={`impact image${index}`} />
              </div>
              <p>
                <q>{card.description}</q>
              </p>
            </div>
          </Card>
        ))}
      </div>
      <p style={{ textAlign: "center" }}>See More</p>
      {isAuthenticated && (
        <div className={styles.publishReportButton}>
          <Button variant="primary-green">Publish Your Own Report</Button>
        </div>
      )}
      <div className={styles.globalReach}>
        <p className={styles.title}>View Our Global Reach</p>
        <img src="/images/worldMap.png" alt="World Map" />
      </div>
    </div>
  );
};
