import { Card } from "@mui/material";
import React from "react";
import { SectionSplit } from "../../sectionSplit/SectionSplit";
import { SlBadge } from "react-icons/sl";
import styles from "./VerificationExplain.module.scss";

export const Bagdes = () => {
  return (
    <>
      <h2>Certification Tiers</h2>
      <Card>
        <SectionSplit
          ratio="20-80"
          left={<SlBadge fontSize={"4rem"} fontWeight={500} color="#F3CE08" />}
          leftClassName={styles.leftLayout}
          right={
            <p>
              Gold - Represents the pinnacle of ethical practice with regular
              audits and robust, ongoing impact metrics, instantly earning you
              priority access to flagship projects and top-tier co-branding
              opportunities.
            </p>
          }
        />
      </Card>
      <Card>
        <SectionSplit
          ratio="20-80"
          left={<SlBadge fontSize={"4rem"} fontWeight={500} color="#C0C0C0" />}
          leftClassName={styles.leftLayout}
          right={
            <p>
              Silver - Showcases your deeper commitment through comprehensive
              impact reports and measurable outcomes, positioning you as a
              results-driven collaborator in the ESG community.
            </p>
          }
        />
      </Card>
      <Card>
        <SectionSplit
          ratio="20-80"
          left={<SlBadge fontSize={"4rem"} fontWeight={500} color="#C6A76A" />}
          leftClassName={styles.leftLayout}
          right={
            <p>
              Bronze - Demonstrates your company’s foundational transparency by
              verifying essential ESG policies and financial statements,
              signaling reliability for introductory NGO partnerships.
            </p>
          }
        />
      </Card>
    </>
  );
};
