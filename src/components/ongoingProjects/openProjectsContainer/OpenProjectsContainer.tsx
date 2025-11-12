import { Card } from "../../card/Card";
import styles from "./OpenProjectsContainer.module.scss";
import { CardWithBadge } from "../../cardWithBadge/CardWithBadge";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Button } from "../../button/Button";
import { Link, NavLink } from "react-router-dom";
import { useDataStore } from "../../../store/useDataStore";

export const OpenProjectsContainer = () => {
  const projects = useDataStore((s) => s.projects);

  return (
    <Card className={styles.section}>
      <h3>New open Project</h3>
      <div className={styles.projectsContainer}>
        {projects.slice(0, 3).map((project) => (
          <Link to={`/project/${project.id}`}>
            <CardWithBadge data={project} key={project.id} showProjectActions />
          </Link>
        ))}
      </div>
      <div>
        <NavLink to={"/allProjects"}>
          <Button variant="none" padding="padding-sm">
            See all new projects <FontAwesomeIcon icon={faArrowRight} />
          </Button>
        </NavLink>
      </div>
    </Card>
  );
};
