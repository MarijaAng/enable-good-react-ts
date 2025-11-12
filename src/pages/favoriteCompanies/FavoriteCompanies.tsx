import styles from "./FavoriteCompanies.module.scss";
import { useFavoritesStore } from "../../store/useFavoriteStore";
import { Link } from "react-router-dom";
import { CardWithBadge } from "../../components/cardWithBadge/CardWithBadge";
import { useDataStore } from "../../store/useDataStore";
import { SectionHeader } from "../../components/sectionHeader/SectionHeader";

export const FavoriteCompanies = () => {
  const favoriteIds = useFavoritesStore((s) => s.favorites);
  const companies = useDataStore((s) => s.companies);

  const favoriteCompanies = companies.filter((c) => favoriteIds.includes(c.id));

  if (!favoriteCompanies.length) {
    return <p>No saved companies yet.</p>;
  }

  return (
    <SectionHeader title="Your saved Profiles">
      <div className={styles.companiesContainer}>
        {favoriteCompanies.map((company) => (
          <Link to={`/profile/${company.id}`}>
            <CardWithBadge showCompanyActions data={company} />
          </Link>
        ))}
      </div>
    </SectionHeader>
  );
};
