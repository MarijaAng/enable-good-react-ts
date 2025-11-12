import { Banner } from "../../components/banner/Banner";
import { CallToActionSection } from "../../components/callToActionSection/CallToActionSection";
import { FeaturesSection } from "../../components/featuresSection/FeaturesSection";
import { HowItWorksSection } from "../../components/howItWorksSection/HowItWorksSection";
import { ImpactSection } from "../../components/impactSection/ImpactSection";
import { SectionLayout } from "../../components/sectionLayout/SectionLayout";
import { SolutionsSection } from "../../components/solutionsSection/SolutionsSection";
import { SubscriptionSection } from "../../components/subscriptionSection/SubscriptionSection";
import { Testimonials } from "../../components/testimonials/Testimonials";
import { ImpactSectionCards } from "../../data/cardsData";

export const Home = () => {
  return (
    <>
      <Banner />
      <FeaturesSection />
      <SolutionsSection />
      <HowItWorksSection />
      <SectionLayout
        title="Our impact in numbers"
        subtitle="Measure the difference we make together through transformative
          partnerships"
      >
        <ImpactSection impacts={ImpactSectionCards} />
      </SectionLayout>
      <CallToActionSection />
      <SubscriptionSection />
      <Testimonials />
    </>
  );
};
