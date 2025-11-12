import styles from "./ProjectCard.module.scss";
import { Button } from "../button/Button";
import { useDataStore } from "../../store/useDataStore";
import { Link } from "react-router-dom";

type ProjectCardProps = {
  title: string;
  impact?: string;
  achievements: string;
  companiesArr: string[];
  filters: string[];
  variant?: "big" | "small";
  imageUrl?: string;
};

export const ProjectCard = ({
  title,
  impact,
  achievements,
  companiesArr,
  filters,
  variant = "small",
  imageUrl,
}: ProjectCardProps) => {
  const companies = useDataStore((c) => c.companies);
  const showImage = variant === "big" && imageUrl;
  const filterStyle =
    variant === "big"
      ? styles.primaryFilterButton
      : styles.secondaryFilterButton;

  return (
    <div className={`${styles.projectCard} ${styles[variant]}`}>
      <ul className={styles.projectFilters}>
        {filters.map((filter, index) => (
          <li key={index} className={filterStyle}>
            {filter}
          </li>
        ))}
      </ul>

      <div className={styles.projectCardContent}>
        <div className={styles.dataContainer}>
          {variant === "big" ? <h1>{title}</h1> : <h3>{title}</h3>}

          <h5>{impact}</h5>
          <p>{achievements}</p>

          <ul className={styles.projectCompanies}>
            {companiesArr.map((company, index) => (
              <Link to={`/profile/${company}`}>
                <li key={index}>
                  <img
                    src={
                      companies.find((c: any) => c.id === company)?.imageUrl ||
                      ""
                    }
                  />
                </li>
              </Link>
            ))}
          </ul>
          <div className={styles.viewPartnerButton}>
            <Button variant="primary-blue">View project</Button>
          </div>
        </div>

        {showImage && (
          <div className={styles.imageContainer}>
            <img src={imageUrl} alt="Project" />
          </div>
        )}
      </div>
    </div>
  );
};
