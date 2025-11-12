import { SectionSplit } from "../../sectionSplit/SectionSplit";
import { SlBadge } from "react-icons/sl";
import styles from "./VerificationConfirm.module.scss";

const Benefits = [
  "Fast-track NGO introductions",
  "Dashboard analytics and insights",
  "Co-branding opportunities",
  "Exclusive CSR newsletters",
  "Early access to flagship programs",
  "Priority customer support",
];

export const VerificationConfirm = () => {
  return (
    <div>
      <div className="sectionTitle">
        <h2>Congratulations—You've Earned Your Gold Badge!</h2>
        <p>Your commitment to transparency is now recognized.</p>
      </div>
      <SectionSplit
        ratio="20-80"
        leftClassName="flexCenter"
        left={<SlBadge fontSize={"5rem"} fontWeight={500} color="#F3CE08" />}
        right={
          <p>
            Having earned the Gold badge, your company is now recognized as an
            industry leader in transparency and ethical practice, instantly
            building trust with NGOs and corporate peers. You'll receive
            priority access to flagship projects, exclusive co-branding
            opportunities, and tailored CSR insights to amplify your impact.
            Your badge will remain on your profile as long as your disclosures
            are up to date.
          </p>
        }
      />
      <div className={styles.benefitsSection}>
        <h3 className="sectionTitle">Your Benefits</h3>
        <div className={styles.benefitsContainer}>
          {Benefits.map((benefit, index) => (
            <p key={index} className={styles.benefit}>
              {benefit}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};
