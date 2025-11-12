import styles from "./ProfileProjectCard.module.scss";
import { ProgressBar } from "../../onboarding/progressBar/ProgressBar";
import { Button } from "../../button/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import type { Project } from "../../../types/project";

interface ProfileProjectCardProps {
  project: Project;
}

export const ProfileProjectCard = ({ project }: ProfileProjectCardProps) => {
  return (
    <div className={styles.projectCard}>
      <div className={styles.cardHeader}>
        <div>
          <h2>{project.name}</h2>
          <p>with PepsiCo Foundation</p>
          <p>{project.industry}</p>
        </div>
        <div className="roundedImageSmall">
          <img src={project.imageUrl} alt={project.name} />
        </div>
      </div>
      <div style={{ width: "80%" }}>
        <ProgressBar percentagePosition="inline" currentStep={3} />
      </div>
      <div className={styles.cardDescription}>
        <p>{project.shortDescription}</p>
        <Button padding="padding-sm" radius="full">
          <FontAwesomeIcon icon={faArrowRight} />
        </Button>
      </div>
    </div>
  );
};
