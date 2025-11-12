import { Button } from "../button/Button";
import { Card } from "../card/Card";
import styles from "./CardWithBadge.module.scss";
import type { CardWithBadgeProps } from "../../types/card";

export const CardWithBadge = ({
  showCompanyActions,
  showProjectActions,
  data,
}: CardWithBadgeProps) => {
  return (
    <Card className={styles.cardLayout}>
      <div className={styles.cardImage}>
        <img src={data.imageUrl} alt={data.name} />
        <span>Badge</span>
      </div>
      <div className={styles.cardBody}>
        <h4>{data.name}</h4>
        <p className={showCompanyActions ? styles.textGray : ""}>
          {data.shortDescription}
        </p>
        {showCompanyActions && (
          <div className={styles.connectButtons}>
            <Button variant="primary-green" radius="md">
              Connect
            </Button>
            <Button variant="outline-green" radius="md">
              Not for me
            </Button>
          </div>
        )}
        {showProjectActions && (
          <div className={styles.seeProjectButton}>
            <Button variant="primary-green">See full project</Button>
          </div>
        )}
      </div>
    </Card>
  );
};
