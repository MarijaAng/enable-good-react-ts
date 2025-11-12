import { SectionLayout } from "../sectionLayout/SectionLayout";
import { Button } from "../button/Button";
import { Link } from "react-router-dom";

interface JoinProps {
  title: string;
  subtitle: string;
}

export const Join = ({ title, subtitle }: JoinProps) => {
  return (
    <SectionLayout title={title} subtitle={subtitle}>
      <div className="buttons">
        <Link to="/learning-hub">
          <Button variant="outline-blue">Learn More</Button>
        </Link>
        <Link to="/onboarding">
          <Button variant="primary-blue">Join Now</Button>
        </Link>
      </div>
    </SectionLayout>
  );
};
