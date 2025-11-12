import { featuresSectionCards } from "../../data/cardsData";
import styles from "./FeatureSection.module.scss";
import { Card } from "../card/Card";
import clsx from "clsx";
import { Button } from "../button/Button";
import { SectionLayout } from "../sectionLayout/SectionLayout";

export const FeaturesSection = () => {
  return (
    <>
      <SectionLayout
        title="Simplifying Corporate - NGO Partnerships"
        subtitle="We provide all the tools you need to discover, establish, and manage
            impactful partnerships while meeting your ESG goals"
      >
        <div className={styles.cardsContainer}>
          {featuresSectionCards.map((card, index) => (
            <Card
              key={index}
              backgroundColor={card.backgroundColor}
              color={card.color}
            >
              {card.imageUrl && (
                <img
                  src={card.imageUrl}
                  alt={card.title}
                  className={styles.image}
                ></img>
              )}
              <div className="cardBody">
                <h1 style={{ color: `${card.color}` }}>{card.title}</h1>
                <p style={{ color: `${card.color}` }}>{card.description}</p>
                {card.buttonText && (
                  <div
                    className={clsx(
                      "buttonWrapper",
                      card.buttonPosition === "right" ? "right" : "center"
                    )}
                  >
                    <Button
                      variant="outline-white"
                      onClick={card.onButtonClick}
                    >
                      {card.buttonText}
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </SectionLayout>
    </>
  );
};
