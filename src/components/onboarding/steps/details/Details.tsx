import { useFormContext } from "react-hook-form";
import { ButtonSelect } from "../../../buttonSelect/ButtonSelect";
import styles from "./Details.module.scss";

export const Details = ({ errors }: any) => {
  const { register, setValue } = useFormContext();

  return (
    <div className={`container ${styles.details}`}>
      <div className={styles.form}>
        <div>
          <input
            type="text"
            id="organizationName"
            placeholder="Organization Name"
            {...register("organizationName")}
          />
          {errors?.organizationName && (
            <p className="errorMessage">{errors.organizationName.message}</p>
          )}
        </div>
        <div>
          <input
            type="text"
            id="countryRegion"
            placeholder="Country / Region"
            {...register("countryRegion")}
          />
          {errors?.countryRegion && (
            <p className="errorMessage">{errors.countryRegion.message}</p>
          )}
        </div>
        <div>
          <input
            type="text"
            id="causeArea"
            placeholder="Cause Area / Focus Area"
            {...register("focusArea")}
          />
          {errors?.focusArea && (
            <p className="errorMessage">{errors.focusArea.message}</p>
          )}
        </div>
        <div>
          <input
            type="text"
            id="website"
            placeholder="Website (optional)"
            {...register("website")}
          />
          {errors?.website && (
            <p className="errorMessage">{errors.website.message}</p>
          )}
        </div>
        <div>
          <input
            type="text"
            id="charityNumber"
            {...register("registeredCharityNumber")}
            placeholder="Register charity number"
          />
          {errors?.registeredCharityNumber && (
            <p className="errorMessage">
              {errors.registeredCharityNumber.message}
            </p>
          )}
        </div>
        <div>
          <input
            type="text"
            id="organizationSize"
            {...register("organizationSize")}
            placeholder="Size of Organization"
          />
          {errors?.organizationSize && (
            <p className="errorMessage">{errors.organizationSize.message}</p>
          )}
        </div>
        <div>
          <input
            type="email"
            id="emailAddress"
            {...register("email")}
            placeholder="Email address"
          />
          {errors?.email && (
            <p className="errorMessage">{errors.email.message}</p>
          )}
        </div>
      </div>
      <div className={styles.partnershipGoals}>
        <div className={styles.title}>
          <h2>Partnership Goals</h2>
          <p>What are you looking for?</p>
        </div>
        <ButtonSelect
          options={["Find partners", "Join projects", "Share knowledge"]}
          onChange={(values) =>
            setValue("partnershipGoals", values, { shouldValidate: true })
          }
        />
        <input
          type="text"
          id="description"
          placeholder="Short description or mission (optional)"
          {...register("shortDescription")}
        />
      </div>
      <div className={styles.developmentGoals}>
        <div className={styles.title}>
          <h2>Choose Relevant SDGs</h2>
          <p>
            Select up to 3 UN Sustainable Development Goals your org is working
            on
          </p>
        </div>

        <ButtonSelect
          options={[
            "No Poverty",
            "Zero Hunger",
            "Good Health and Well-Being",
            "Quality Education",
            "Gender Equality",
            "Clean Water and Sanitation",
            "Affordable and Clean Energy",
            "Decent Work and Economic Growth",
            "Industry, Innovation and Infrastructure",
            "Responsible Consumption and Production",
            "Climate Action",
            "Life Below Water",
            "Life on Land",
            "Peace, Justice and Strong Institutions",
            "Partnerships for the Goals",
            "Reduced Inequalities",
            "Sustainable Cities and Communities",
          ]}
          onChange={(values) =>
            setValue("sdgs", values, { shouldValidate: true })
          }
        />
        {errors?.sdgs && <p className="errorMessage">{errors.sdgs.message}</p>}
      </div>
    </div>
  );
};
