import { useOnboardingStore } from "../../store/useOnboardingStore";
import styles from "./Verification.module.scss";
import { ProgressBar } from "../../components/onboarding/progressBar/ProgressBar";
import { Button } from "../../components/button/Button";
import { Link, useNavigate } from "react-router-dom";
import { UploadDocuments } from "../../components/verificationSteps/uploadDocuments/UploadDocuments";
import { DocumentsReview } from "../../components/verificationSteps/documentsReview/DocumentsReview";
import { VerificationConfirm } from "../../components/verificationSteps/verificationConfirm/VerificationConfirm";
import { SectionHeader } from "../../components/sectionHeader/SectionHeader";

const stepComponents = [UploadDocuments, DocumentsReview, VerificationConfirm];

export const Verification = () => {
  const { currentStep, nextStep, prevStep, reset } = useOnboardingStore();
  const navigate = useNavigate();

  const StepComponent = stepComponents[currentStep];

  const handleFinish = () => {
    navigate("/userAccount");
    reset();
  };

  const handleDecline = () => {
    navigate("/welcome");
    reset();
  };

  return (
    <SectionHeader title="Verification Steps">
      <div>
        <ProgressBar
          totalSteps={stepComponents.length}
          currentStep={currentStep + 1}
          percentagePosition="inline"
        />
        <div className={styles.progressBarSteps}>
          <p>Upload Your Documentation</p>
          <p>Expert review</p>
          <p>Earn Your Badge & Unlock Benefits</p>
        </div>
      </div>
      <StepComponent />

      {currentStep < stepComponents.length - 1 ? (
        <div className={styles.navigatingButtons}>
          {currentStep === 0 ? (
            <Link to="/userAccount/verification">
              <Button
                padding="padding-ulg"
                variant="outline-green"
                onClick={prevStep}
              >
                Previous step
              </Button>
            </Link>
          ) : (
            <Button
              padding="padding-ulg"
              variant="outline-green"
              onClick={prevStep}
            >
              Previous step
            </Button>
          )}

          <Button
            padding="padding-ulg"
            variant="primary-green"
            onClick={nextStep}
          >
            Next Step
          </Button>
        </div>
      ) : (
        <div className={styles.finishButtons}>
          <Button
            padding="padding-ulg"
            variant="outline-green"
            onClick={handleDecline}
          >
            Back to Dasboard
          </Button>
          <Button
            padding="padding-ulg"
            variant="primary-green"
            onClick={handleFinish}
          >
            Share your Badge
          </Button>
        </div>
      )}
    </SectionHeader>
  );
};
