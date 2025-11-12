import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button } from "../../../button/Button";
import { Card } from "../../../card/Card";
import styles from "./RoleSelection.module.scss";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { SectionSplit } from "../../../sectionSplit/SectionSplit";
import { useFormContext } from "react-hook-form";
import { useTheme } from "../../../../context/ThemeContext";
import { useOnboardingStore } from "../../../../store/useOnboardingStore";

export const RoleSelection = ({ errors }: any) => {
  const { register, setValue } = useFormContext();
  const { setTheme } = useTheme();
  const { nextStep } = useOnboardingStore();

  const handleSelect = (role: "ngo" | "company") => {
    setValue("role", role, { shouldValidate: true });
    setTheme(role);
    nextStep();
  };

  return (
    <div className="container">
      <h2>Choose your role</h2>
      <SectionSplit
        ratio="50-50"
        left={
          <Card
            backgroundColor="var(--color-green)"
            color="#fff"
            className={styles.cardHeight}
          >
            <div className="cardBody">
              <h2>NGO</h2>
              <p>
                Register as a Non - Govermental Organization to connect with
                companies and receive support.
              </p>
              <input
                type="radio"
                value="ngo"
                {...register("role")}
                style={{ display: "none" }}
              />
              <Button
                radius="full"
                variant="primary-white"
                type="button"
                onClick={() => handleSelect("ngo")}
              >
                <FontAwesomeIcon icon={faArrowRight} />
              </Button>
            </div>
          </Card>
        }
        right={
          <Card
            backgroundColor="var(--color-blue)"
            color="#fff"
            className={styles.cardHeight}
          >
            <div className="cardBody">
              <h2>Company</h2>
              <p>
                Register as a company to support NGOs and make a positive
                impact.
              </p>
              <input
                type="radio"
                value="company"
                {...register("role")}
                style={{ display: "none" }}
              />
              <Button
                radius="full"
                variant="primary-white"
                onClick={() => handleSelect("company")}
              >
                <FontAwesomeIcon icon={faArrowRight} />
              </Button>
            </div>
          </Card>
        }
      />
      {errors?.role && (
        <p style={{ color: "red", marginTop: "8px" }}>{errors.role.message}</p>
      )}
    </div>
  );
};
