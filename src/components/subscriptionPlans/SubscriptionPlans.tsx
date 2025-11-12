import styles from "./SubscriptionPlans.module.scss";
import { Button } from "../button/Button";
import { Card } from "../card/Card";
import type { SubscriptionPlan } from "../../types/card";
import { ngoPlans } from "../../data/cardsData";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { useFormContext } from "react-hook-form";

export const SubscriptionPlans = ({ errors }: { errors?: any }) => {
  const { register, setValue, watch } = useFormContext();
  const selectedPlan = watch("plan");

  const handleSelect = (plan: string) => {
    setValue("plan", plan, { shouldValidate: true });
  };

  const plans: SubscriptionPlan[] = ngoPlans;

  return (
    <div className="container">
      <div className={styles.plansContainer}>
        {plans.map((plan) => (
          <div key={plan.title} className={styles.cardWrapper}>
            {plan.mostPopular && (
              <div
                className={styles.mostPopular}
                style={{ backgroundColor: "var(--color-green)" }}
              >
                Most popular
              </div>
            )}

            <Card
              backgroundColor={
                selectedPlan === plan.title ? "var(--color-green)" : "#fff"
              }
              className={styles.cardInner}
            >
              <div className={`cardBody ${styles.planCard}`}>
                <h3
                  className={`${styles.title} ${
                    selectedPlan === plan.title ? styles.activeTitle : ""
                  }`}
                >
                  {plan.title}
                </h3>
                <p className={styles.price}>{plan.price}</p>

                <ul className={styles.features}>
                  {plan.features.map((f, i) => (
                    <li
                      key={i}
                      style={{
                        color: selectedPlan === plan.title ? "#fff" : "#000",
                      }}
                    >
                      <FontAwesomeIcon icon={faCheck} /> {f}
                    </li>
                  ))}
                </ul>

                <Button
                  variant="outline-green"
                  type="button"
                  onClick={() => handleSelect(plan.title)}
                >
                  Subscribe
                </Button>

                <input
                  type="radio"
                  value={plan.title}
                  {...register("plan")}
                  style={{ display: "none" }}
                />
              </div>
            </Card>
          </div>
        ))}
      </div>

      {errors?.plan && (
        <p style={{ color: "red", marginTop: "8px" }}>{errors.plan.message}</p>
      )}
    </div>
  );
};
