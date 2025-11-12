import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Carousel } from "../../components/carousel/Carousel";
import styles from "./MatchmakingHub.module.scss";
import { Link } from "react-router-dom";
import { Button } from "../../components/button/Button";
import { useFavoritesStore } from "../../store/useFavoriteStore";
import { useState } from "react";
import { useDataStore } from "../../store/useDataStore";
import { faHeart as solidHeart } from "@fortawesome/free-solid-svg-icons";
import { faHeart as regularHeart } from "@fortawesome/free-regular-svg-icons";
import { SectionHeader } from "../../components/sectionHeader/SectionHeader";

export const MatchmakingHub = () => {
  const companies = useDataStore((s) => s.companies);
  const { favorites, toggleFavorite } = useFavoritesStore();

  const [activeIndex, setActiveIndex] = useState(0);
  const activeCompany = companies[activeIndex];

  const isFavorite = favorites.includes(activeCompany.id);

  return (
    <SectionHeader title="Matchmaking hub">
      <p>
        Our intelligent system matches you with aligned partners based on shared
        values, goals and capacity.
      </p>
      <div className={styles.topActionButtons}>
        <Link to="/favorites">
          <p>See Saved Profiles</p>
        </Link>
        <div className={styles.favorite}>
          <FontAwesomeIcon
            fontSize={"2rem"}
            icon={isFavorite ? solidHeart : regularHeart}
            onClick={() => toggleFavorite(activeCompany.id)}
          />
          <p>Save for later</p>
        </div>
      </div>
      <Carousel setActiveIndex={setActiveIndex} />
      <div className={styles.bottomActionButtons}>
        <Link to={`/profile/${activeCompany.id}`}>
          <Button variant="primary-green" padding="padding-ulg">
            See Profile
          </Button>
        </Link>
        <Link to={`/partnershipRequest/${activeCompany.id}`}>
          <Button variant="outline-green" padding="padding-ulg">
            Contact
          </Button>
        </Link>
      </div>
    </SectionHeader>
  );
};
