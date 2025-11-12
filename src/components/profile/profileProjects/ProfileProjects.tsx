import styles from "./ProfileProjects.module.scss";
import { ProfileProjectCard } from "../profileProjectCard/ProfileProjectCard";
import { ImageLibrary } from "../imageLibrary/ImageLibrary";
import { useParams } from "react-router-dom";
import { useDataStore } from "../../../store/useDataStore";

export const ProfileProjects = () => {
  const { id } = useParams();
  const companies = useDataStore((s) => s.companies);
  const projects = useDataStore((s) => s.projects);

  const company = companies.find((c) => c.id === id);
  const companyProjects = company
    ? projects.filter((proj) => company?.projects.includes(proj.id))
    : [];

  return (
    <>
      <div className={styles.projectsContainer}>
        {companyProjects.length === 0 ? (
          <p>This company has not started any projects yet.</p>
        ) : (
          companyProjects.map((project) => (
            <ProfileProjectCard key={project.id} project={project} />
          ))
        )}
      </div>
      <ImageLibrary />
    </>
  );
};
