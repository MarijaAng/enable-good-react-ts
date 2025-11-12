import styles from "./Card.module.scss";
import type { CardProps } from "../../types/card";

export const Card = ({
  backgroundColor = "#fff",
  color = "#000",
  children,
  className,
}: CardProps) => {
  return (
    <div
      className={`${styles.card} ${className || ""}`}
      style={{
        backgroundColor,
        color,
      }}
    >
      {children}
    </div>
  );
};
