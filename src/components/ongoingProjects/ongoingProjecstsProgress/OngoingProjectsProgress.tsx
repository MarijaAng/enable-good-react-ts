import { Card } from "../../card/Card";
import styles from "./OngoingProjectsProgress.module.scss";
import {
  ProgressBar,
  type ProgressBarProps,
} from "../../onboarding/progressBar/ProgressBar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Button } from "../../button/Button";

const OngoingProjects: ProgressBarProps[] = [
  { label: "Pathway Out", totalSteps: 10, currentStep: 3 },
  {
    label: "BrightMind Alliance",
    totalSteps: 10,
    currentStep: 5,
  },
  {
    label: "EarthPulse Movement",
    totalSteps: 10,
    currentStep: 8,
  },
];

export const OngoingProjectsProgress = () => {
  return (
    <Card className={styles.section}>
      <h3>Ongoing projects progress</h3>
      {OngoingProjects.map((project, index) => (
        <ProgressBar key={index} {...project} percentagePosition="inline" />
      ))}
      <div>
        <Button variant="none" padding="padding-sm">
          See all projects <FontAwesomeIcon icon={faArrowRight} />
        </Button>
      </div>
    </Card>
  );
};
