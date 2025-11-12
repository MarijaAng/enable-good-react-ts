import styles from "./HowItWorksSection.module.scss";
import { HowItWorksSectionCards } from "../../data/cardsData";
import { Card } from "../card/Card";
import { SectionLayout } from "../sectionLayout/SectionLayout";

export const HowItWorksSection = () => {
  return (
    <>
      <div style={{ backgroundColor: "var(--color-bg-secondary)" }}>
        <SectionLayout
          title="How Enable Good works"
          subtitle=" Our stremlined process makes it easy for companies to find, connect
            and collaborate with NGOs that align with their ESG goals"
        >
          <div className={styles.cardsContainer}>
            {HowItWorksSectionCards.map((card, index) => (
              <Card
                key={index}
                backgroundColor="var(--color-bg-primary)"
                className={styles.card}
              >
                <div className={styles.imgContainer}>
                  <img src={card.imageUrl} alt={card.title} />
                </div>
                <div className="cardBody">
                  <h1>{card.title}</h1>
                  <p>{card.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </SectionLayout>
      </div>
    </>
  );
};
