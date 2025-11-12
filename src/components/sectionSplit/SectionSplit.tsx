import type { ReactNode } from "react";
import styles from "./SectionSplit.module.scss";

type SectionSplitProps = {
  left: ReactNode;
  right: ReactNode;
  leftClassName?: string;
  rightClassName?: string;
  reverse?: boolean;
  ratio?: "50-50" | "70-30" | "30-70" | "20-80";
};

export const SectionSplit = ({
  left,
  right,
  leftClassName,
  rightClassName,
  reverse,
  ratio = "50-50",
}: SectionSplitProps) => {
  return (
    <div
      className={`${styles.sectionSplit}  ${reverse ? styles.reverse : ""}  ${
        styles[`ratio-${ratio}`]
      }`}
    >
      <div className={`${styles.left} ${leftClassName || ""}`}>{left}</div>
      <div className={`${styles.right} ${rightClassName || ""}`}>{right}</div>
    </div>
  );
};
