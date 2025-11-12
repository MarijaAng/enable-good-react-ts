import { ngoPlans } from "../../../../data/cardsData";
import { Button } from "../../../button/Button";
import styles from "./WelcomeSubscriptionPlan.module.scss";

export const WelcomeSubscriptionPlan = ({
  selectedPlan,
  onBack,
  onConfirm,
}: any) => {
  const planData = ngoPlans.find((p) => p.title === selectedPlan);

  if (!planData) return <p>No plan Found.</p>;

  return (
    <div className={`container ${styles.sectionsGap}`}>
      <div>
        <h2>{`You're in! Welcome to the ${planData.title} Plan`}</h2>
        <p>{`${planData.subtitle}`}</p>
        <div className={styles.subscriptionDetails}>
          <p>{`Plan: ${planData.title}`}</p>
          <p>{`Billing: ${planData.price}`}</p>
          <p>{`Next billing date:`}</p>
        </div>
      </div>
      <div className={styles.planDescription}>
        <h2>What You Can Do Now</h2>
        <ul>
          {planData.whatYouCanDo?.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
      <div>
        <p>Need Help?</p>
        <p>
          We're here to support you as you build purpose-driven
          partnerships.Contact your support team → support@enablegood.org
        </p>
      </div>
      <div className={styles.navigateButtons}>
        <Button
          type="button"
          variant="outline-green"
          onClick={onBack}
          padding="padding-ulg"
        >
          Previous Step
        </Button>
        <Button
          type="button"
          variant="primary-green"
          onClick={onConfirm}
          padding="padding-ulg"
        >
          Continue
        </Button>
      </div>
    </div>
  );
};
