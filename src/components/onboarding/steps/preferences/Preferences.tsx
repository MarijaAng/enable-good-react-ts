import styles from "./Preferences.module.scss";
import { ButtonSelect } from "../../../buttonSelect/ButtonSelect";
import { useFormContext } from "react-hook-form";

export const Preferences = ({ errors }: any) => {
  const { setValue } = useFormContext();

  return (
    <div className="container">
      <div>
        <h2>Partnership Preferences (Optional)</h2>
        <p>Helps match users with ideal partners down the line.</p>
      </div>
      <div className={styles.preferencesOptions}>
        <ButtonSelect
          title="Partner type"
          options={["Companies", "NGOs", "Just exploring"]}
          onChange={(value) =>
            setValue("partnerType", value[0] || undefined, {
              shouldValidate: true,
            })
          }
        />
        <ButtonSelect
          title="ESG pillars"
          options={["Environmental", "Social", "Governance"]}
          onChange={(value) =>
            setValue("esg", value[0] || undefined, {
              shouldValidate: true,
            })
          }
        />
        <ButtonSelect
          title="Location"
          options={["Local-only", "Regional", "Global partnerships"]}
          onChange={(value) =>
            setValue("location", value[0] || undefined, {
              shouldValidate: true,
            })
          }
        />
        <ButtonSelect
          title="Duration"
          options={["One-time collaboration", "Short-term", "Project-based"]}
          onChange={(value) =>
            setValue("duration", value[0], {
              shouldValidate: true,
            })
          }
        />
      </div>
    </div>
  );
};
