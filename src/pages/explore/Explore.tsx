import { NavLink } from "react-router-dom";
import { CompaniesIcons } from "../../components/companiesIcons/CompaniesIcons";
import { Filter } from "../../components/filter/Filter";
import { ProjectCard } from "../../components/projectCard/ProjectCard";
import { SectionLayout } from "../../components/sectionLayout/SectionLayout";
import { useAuthStore } from "../../store/useAuthStore";
import { useDataStore } from "../../store/useDataStore";
import { useFiltersStore } from "../../store/useFiltersStore";
import styles from "./Explore.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import Slider from "react-slick";
import { Join } from "../../components/joinSection/Join";

interface ArrowProps {
  onClick?: () => void;
}

const NextArrow = ({ onClick }: ArrowProps) => (
  <div className={styles.nextArrowPosition} onClick={onClick}>
    <FontAwesomeIcon icon={faChevronRight} style={{ fontSize: "1.5rem" }} />
  </div>
);

const PrevArrow = ({ onClick }: ArrowProps) => (
  <div className={styles.prevArrowPosition} onClick={onClick}>
    <FontAwesomeIcon icon={faChevronLeft} style={{ fontSize: "1.5rem" }} />
  </div>
);

export const Explore = () => {
  const { isAuthenticated } = useAuthStore();
  const projects = useDataStore((s) => s.projects);
  const filters = useFiltersStore((s) => s.filters);
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  const filteredProjects = projects.filter((project) => {
    return (
      (filters.esgGoal === "all" || project.esg.includes(filters.esgGoal)) &&
      (filters.sdgGoal === "all" || project.sdgs.includes(filters.sdgGoal)) &&
      (filters.industrie === "all" || project.industry === filters.industrie) &&
      (filters.project === "all" || project.id === filters.project) &&
      (filters.partner === "all" ||
        project.companiesInvolved.includes(filters.partner))
    );
  });

  return (
    <SectionLayout
      title="Good Things Happen When We Team Up"
      subtitle="From planting forests to empowering communities — explore real stories of companies and NGOs making impact happen, together."
    >
      <Filter />

      {filteredProjects.length > 0 ? (
        <div className={styles.cardsContainer}>
          <NavLink to={`/project/${filteredProjects[0].id}`}>
            <ProjectCard
              key={filteredProjects[0].id}
              variant="big"
              title={filteredProjects[0].name}
              impact={filteredProjects[0].impact}
              achievements={filteredProjects[0].shortDescription}
              companiesArr={filteredProjects[0].companiesInvolved}
              filters={filteredProjects[0].sdgs}
              imageUrl={filteredProjects[0].imageUrl}
            />
          </NavLink>
          <Slider {...settings} className={styles.slider}>
            {filteredProjects.slice(1).map((project) => (
              <NavLink to={`/project/${project.id}`}>
                <div className={styles.slideItem}>
                  <ProjectCard
                    key={project.id}
                    variant="small"
                    title={project.name}
                    achievements={project.impact}
                    filters={project.sdgs}
                    impact={project.shortDescription}
                    companiesArr={project.companiesInvolved}
                  />
                </div>
              </NavLink>
            ))}
          </Slider>
        </div>
      ) : (
        <p>There are no projects that correspond with your filter.</p>
      )}
      {isAuthenticated ? (
        <SectionLayout title="Changemakers Around the Globe" titleSize="h2">
          <CompaniesIcons color="black" />
        </SectionLayout>
      ) : (
        <Join
          title="Got a project in mind?"
          subtitle="Or just surious how you could team up for good? Let's explore what's possible - together."
        />
      )}
    </SectionLayout>
  );
};
