import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useOnboardingStore } from "../../store/useOnboardingStore";
import { useMemo } from "react";
import { fullSchema, stepsSchema } from "./schema";
import { RoleSelection } from "../../components/onboarding/steps/roleSelection/RoleSelection";
import { Details } from "../../components/onboarding/steps/details/Details";
import { Preferences } from "../../components/onboarding/steps/preferences/Preferences";
import { Documents } from "../../components/onboarding/steps/documents/Documents";
import { SubscriptionPlans } from "../../components/subscriptionPlans/SubscriptionPlans";
import styles from "./Onboarding.module.scss";
import { SectionLayout } from "../../components/sectionLayout/SectionLayout";
import { ProgressBar } from "../../components/onboarding/progressBar/ProgressBar";
import { WelcomeSubscriptionPlan } from "../../components/onboarding/steps/welcomeSubscriptionPlan/WelcomeSubscriptionPlan";
import { Success } from "../success/Success";
import { Button } from "../../components/button/Button";

type FormData = z.infer<typeof fullSchema>;

const stepComponents = [
  RoleSelection,
  Details,
  Preferences,
  Documents,
  SubscriptionPlans,
];

export const Onboarding = () => {
  const {
    currentStep,
    nextStep,
    prevStep,
    finish,
    isFinished,
    goToConfirmStep,
    isConfirmStep,
    reset,
    submitToDb,
  } = useOnboardingStore();

  const currentSchema = useMemo(() => {
    if (currentStep === stepsSchema.length - 1) {
      return fullSchema;
    }
    return stepsSchema[currentStep];
  }, [currentStep]);

  const methods = useForm<FormData>({
    resolver: zodResolver(currentSchema),
    mode: "onTouched",
    defaultValues: {
      role: undefined,
      organizationName: "",
      countryRegion: "",
      focusArea: "",
      website: "",
      registeredCharityNumber: "",
      organizationSize: "",
      email: "",
      partnershipGoals: [],
      shortDescription: "",
      sdgs: [],
      partnerType: undefined,
      esg: undefined,
      location: undefined,
      duration: undefined,
      documents: "",
      plan: undefined,
    },
  });

  const {
    handleSubmit,
    trigger,
    formState: { errors },
  } = methods;

  const onSubmit = () => {
    goToConfirmStep();
  };

  const handleNext = async () => {
    const valid = await trigger();
    if (valid) {
      nextStep();
    }
  };

  const handlePrevious = () => {
    prevStep();
  };

  const StepComponent = stepComponents[currentStep];

  if (isConfirmStep && !isFinished && methods.getValues("plan")) {
    const selectedPlan = methods.getValues("plan");
    return (
      <WelcomeSubscriptionPlan
        selectedPlan={selectedPlan}
        onBack={() => prevStep()}
        onConfirm={() => {
          const finalData = methods.getValues();
          finish(finalData);
          submitToDb();
        }}
      />
    );
  }

  if (isFinished) {
    return <Success onFinish={() => reset()} />;
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <SectionLayout title="Onboarding Steps">
          <div className={styles.progressBarSteps}>
            <p>Role Selection</p>
            <p>Details</p>
            <p>Preferences</p>
            <p>Documents</p>
            <p>Subscription</p>
          </div>
          <ProgressBar
            totalSteps={stepComponents.length}
            currentStep={currentStep}
          />
          <StepComponent errors={errors} />
          <div className={styles.navigatingButtons}>
            {currentStep > 0 && (
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevious}
                padding="padding-ulg"
              >
                Previous
              </Button>
            )}
            <div>
              {currentStep === 3 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleNext}
                  padding="padding-ulg"
                >
                  Upload Later
                </Button>
              )}
              {currentStep > 0 && currentStep < stepComponents.length - 1 && (
                <Button
                  type="button"
                  variant="primary"
                  onClick={handleNext}
                  padding="padding-ulg"
                >
                  Next
                </Button>
              )}
            </div>
          </div>
        </SectionLayout>
      </form>
    </FormProvider>
  );
};
