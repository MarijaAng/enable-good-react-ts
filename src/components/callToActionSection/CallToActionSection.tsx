import { Button } from "../button/Button";
import { CompaniesIcons } from "../companiesIcons/CompaniesIcons";
import { SectionLayout } from "../sectionLayout/SectionLayout";
import styles from "./CallToActionSection.module.scss";

export const CallToActionSection = () => {
  return (
    <SectionLayout
      title="Ready to make a Difference?"
      subtitle="Join Enable Good and be part of a growing community creating
            meaningful change through strategic partnerships."
      titleSize="h1"
      bgColor="var(--color-blue)"
      textColor="#ffff"
    >
      <div className={styles.buttons}>
        <Button variant="outline-white">Explore Projects</Button>
        <Button variant="primary-yellow">Join Now</Button>
      </div>
      <CompaniesIcons />
    </SectionLayout>
  );
};
