import { PieChartSection } from "../../components/charts/pieChart/PieChartSection";
import { OngoingProjectsProgress } from "../../components/ongoingProjects/ongoingProjecstsProgress/OngoingProjectsProgress";
import { OpenProjectsContainer } from "../../components/ongoingProjects/openProjectsContainer/OpenProjectsContainer";
import { SectionSplit } from "../../components/sectionSplit/SectionSplit";
import styles from "./CurrentProjects.module.scss";
import { SectionHeader } from "../../components/sectionHeader/SectionHeader";

export const CurrentProjects = () => {
  return (
    <SectionHeader title="Current Porjects">
      <>
        <SectionSplit
          ratio="70-30"
          left={
            <>
              <OngoingProjectsProgress />
              <OpenProjectsContainer />
            </>
          }
          right={<PieChartSection />}
          leftClassName={styles.leftLayout}
        />
      </>
    </SectionHeader>
  );
};
