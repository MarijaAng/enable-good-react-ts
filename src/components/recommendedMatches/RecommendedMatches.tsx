import styles from "./RecommendedMatches.module.scss";
import { CardWithBadge } from "../cardWithBadge/CardWithBadge";
import { useDataStore } from "../../store/useDataStore";

const CompaniesImages = [
  "/images/cocacola.jpg",
  "/images/nestle.jpg",
  "/images/porsche.jpg",
];

export const RecommendedMatches = () => {
  const companies = useDataStore((s) => s.companies);

  return (
    <div className={styles.recommendedMatches}>
      <div className={styles.companies}>
        {CompaniesImages.map((image, index) => (
          <div className={styles.imageWrapper} key={index}>
            <img src={image} alt={`index`} />
          </div>
        ))}
      </div>
      <h4>Recommended matches for you</h4>
      <div className={styles.projects}>
        {companies.slice(0, 3).map((company) => (
          <CardWithBadge key={company.id} showCompanyActions data={company} />
        ))}
      </div>
    </div>
  );
};
