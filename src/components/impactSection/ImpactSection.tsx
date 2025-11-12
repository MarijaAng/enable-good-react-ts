import type { Card } from "../../types/card";
import { Card as CardLayout } from "../card/Card";
import styles from "./ImpactSection.module.scss";

type ImpactSectionProps = {
  impacts: Card[];
};

export const ImpactSection = ({ impacts }: ImpactSectionProps) => {
  return (
    <div className={styles.cardsContainer}>
      {impacts.map((impact, index) => (
        <CardLayout key={index} backgroundColor={impact.backgroundColor}>
          <div className="cardBody">
            <h1>{impact.title}</h1>
            {impact.subtitle && <h4>{impact.subtitle}</h4>}
            <p>{impact.description}</p>
          </div>
        </CardLayout>
      ))}
    </div>
  );
};
