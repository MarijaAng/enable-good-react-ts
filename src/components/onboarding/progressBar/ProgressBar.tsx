import styles from "./ProgressBar.module.scss";
import { useOnboardingStore } from "../../../store/useOnboardingStore";

export type ProgressBarProps = {
  currentStep?: number;
  totalSteps?: number;
  label?: string;
  percentagePosition?: "inline";
};

export const ProgressBar = ({
  currentStep,
  totalSteps,
  label,
  percentagePosition,
}: ProgressBarProps) => {
  const storeStep = useOnboardingStore((s) => s.currentStep);
  const defaultTotal = 5;

  const activeStep = currentStep ?? storeStep;
  const steps = totalSteps ?? defaultTotal;

  const progress = Math.min(Math.round((activeStep / steps) * 100), 100);

  return (
    <div className={styles.progressBarContainer}>
      {label && <p className={styles.progressLabel}>{label}</p>}
      <div className={percentagePosition ? styles.inlinePercentages : ""}>
        <div className={styles.progressBar}>
          <div
            className={styles.progressBarInner}
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className={styles.percentageValue}>{progress}%</p>
      </div>
    </div>
  );
};
