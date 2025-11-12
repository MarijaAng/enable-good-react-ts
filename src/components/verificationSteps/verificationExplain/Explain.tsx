import styles from "./VerificationExplain.module.scss";
import { MdOutlineVerified } from "react-icons/md";

export const Explain = () => {
  return (
    <>
      <div className={styles.container}>
        <div className={styles.number}>1</div>
        <div className={styles.content}>
          <h2>
            Why should I verify? <MdOutlineVerified fontSize={"2rem"} />
          </h2>
          <p>
            Verifying your company on Enable Good signals to NGOs and fellow
            corporate partners that you’re serious about transparency and
            impact. Through a simple upload of compliance documents and ESG
            reports, you’ll earn a Bronze, Silver, or Gold certification badge
            that appears on your profile—no more wondering whether a partner
            walks the talk. These tiered credentials build instant credibility,
            unlocking priority access to high-impact projects and streamlined
            collaboration. In today’s competitive ESG landscape, a verified
            badge isn’t just a symbol—it’s your passport to trusted, lasting
            partnerships.
          </p>
        </div>
      </div>
      <div className={styles.container}>
        <div className={styles.number}>2</div>
        <div className={styles.content}>
          <h2>How do I get a certification badge?</h2>
          <p>
            When you complete the verification process—submitting your ESG
            policies, financial statements, and impact reports—our platform
            automatically evaluates your commitment to transparency and ethical
            practice. Based on this review, you'll be awarded a Bronze, Silver,
            or Gold certification badge that's displayed prominently on your
            profile page.
          </p>
        </div>
      </div>
      <div className={styles.container}>
        <div className={styles.number}>3</div>
        <div className={styles.content}>
          <h2>Why should I want a higher badge?</h2>
          <p>
            This tiered system not only demonstrates your adherence to industry
            best practices, but also fast-tracks your access to premium
            partnership opportunities with NGOs and fellow corporates. As you
            climb from Bronze to Gold, you signal an ever-stronger level of
            trustworthiness, making other organizations far more likely to
            choose you as a collaborative partner. Ultimately, verification and
            certification work hand-in-hand to guarantee that every match you
            make is built on a foundation of accountability and credibility.
          </p>
        </div>
      </div>
    </>
  );
};
