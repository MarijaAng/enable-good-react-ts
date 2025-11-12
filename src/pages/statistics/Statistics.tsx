import { SectionSplit } from "../../components/sectionSplit/SectionSplit";
import { Card } from "../../components/card/Card";
import { RevenueChart } from "../../components/charts/revenueChart/RevenueChart";
import { ProjectsTable } from "../../components/charts/projectsTable/ProjectsTable";
import ReviewsQualification from "../../components/charts/reviewsQualification/ReviewsQualification";
import { SalesGoals } from "../../components/charts/salesGoals/SalesGoals";
import { FullReport } from "../../components/charts/fullReport/FullReport";
import { SectionHeader } from "../../components/sectionHeader/SectionHeader";

export const Statistics = () => {
  return (
    <SectionHeader title="Statistics">
      <SectionSplit
        ratio="70-30"
        left={
          <>
            <Card>
              <RevenueChart />
            </Card>
            <Card>
              <ProjectsTable />
            </Card>
          </>
        }
        right={
          <>
            <Card>
              <ReviewsQualification />
            </Card>
            <Card>
              <SalesGoals />
            </Card>
            <Card>
              <FullReport />
            </Card>
          </>
        }
        rightClassName="flexSpaceBetween"
        leftClassName="flexSpaceBetween"
      />
    </SectionHeader>
  );
};
