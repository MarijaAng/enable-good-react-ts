import { useDataStore } from "../../store/useDataStore";
import styles from "./AllProjects.module.scss";
import { CardWithBadge } from "../../components/cardWithBadge/CardWithBadge";
import { Link } from "react-router-dom";
import { SectionHeader } from "../../components/sectionHeader/SectionHeader";

export const AllProjects = () => {
  const projects = useDataStore((s) => s.projects);
  if (!projects.length) return <p>Loading projects...</p>;

  return (
    <SectionHeader title="All ongoing projects">
      <div className={styles.projectsContainer}>
        {projects.map((project) => (
          <Link to={`/project/${project.id}`}>
            <CardWithBadge showProjectActions data={project} />
          </Link>
        ))}
      </div>
    </SectionHeader>
  );
};
