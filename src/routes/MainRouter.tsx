import { Route, Routes } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { PublicLayout } from "../components/publicLayout/PublicLayout";
import { Home } from "../pages/home/Home";
import { LearningHub } from "../pages/learning-hub/LearningHub";
import { ImpactReporting } from "../pages/impact-reporting/ImpactReporting";
import { Explore } from "../pages/explore/Explore";
import { About } from "../pages/about/About";
import { SignIn } from "../pages/signIn/SignIn";
import { Onboarding } from "../pages/onboarding/Onboarding";
import { RoleSelection } from "../components/onboarding/steps/roleSelection/RoleSelection";
import { Details } from "../components/onboarding/steps/details/Details";
import { Preferences } from "../components/onboarding/steps/preferences/Preferences";
import { Documents } from "../components/onboarding/steps/documents/Documents";
import { SubscriptionPlans } from "../components/subscriptionPlans/SubscriptionPlans";
import { PrivateLayout } from "../components/privateLayout/PrivateLayout";
import { Welcome } from "../pages/welcome/Welcome";
import { CurrentProjects } from "../pages/currentProjects/CurrentProjects";
import { Calendar } from "../pages/calendar/Calendar";
import { PartnershipRequest } from "../pages/partnershipRequest/PartnershipRequest";
import { UserAccount } from "../pages/userAccount/UserAccount";
import { PersonalInfo } from "../components/userAccount/personalInfo/PersonalInfo";
import { Profile } from "../pages/profile/Profile";
import { UserPayment } from "../components/userAccount/userPayment/UserPayment";
import { ProfileWork } from "../components/profile/profileWork/ProfileWork";
import { ProfilePartners } from "../components/profile/profilePartners/ProfilePartners";
import { ProfileProjects } from "../components/profile/profileProjects/ProfileProjects";
import { ProfileNewsStories } from "../components/profile/profileNewsStories/ProfileNewsStories";
import { AllProjects } from "../pages/allProjects/AllProjects";
import { ProfileAboutUs } from "../components/profile/profileAboutUs/ProfileAboutUs";
import { Project } from "../pages/project/Project";
import { NotFound } from "../pages/not-found/NotFound";
import { MatchmakingHub } from "../pages/matchmaking-hub/MatchmakingHub";
import { FavoriteCompanies } from "../pages/favoriteCompanies/FavoriteCompanies";
import { Success } from "../pages/success/Success";
import { WelcomeSubscriptionPlan } from "../components/onboarding/steps/welcomeSubscriptionPlan/WelcomeSubscriptionPlan";
import { VerificationExplain } from "../components/verificationSteps/verificationExplain/VerificationExplain";
import { Verification } from "../pages/verification/Verification";
import { Statistics } from "../pages/statistics/Statistics";
import { SubmitDocument } from "../components/verificationSteps/submitDocument/SubmitDocument";
import { Messages } from "../pages/messages/Messages";

export const MainRouter = () => {
  const { isAuthenticated } = useAuthStore();

  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/learning-hub" element={<LearningHub />} />
        <Route path="/impact-reporting" element={<ImpactReporting />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/project/:id" element={<Project />} />
        <Route path="/profile/:id" element={<Profile />}>
          <Route index element={<ProfileWork />} />
          <Route path="ourWork" element={<ProfileWork />} />
          <Route path="partners" element={<ProfilePartners />} />
          <Route path="projects" element={<ProfileProjects />} />
          <Route path="newsStories" element={<ProfileNewsStories />} />
          <Route path="aboutUs" element={<ProfileAboutUs />} />
        </Route>
        <Route path="/onboarding" element={<Onboarding />}>
          <Route index element={<RoleSelection />} />
          <Route path="details" element={<Details />} />
          <Route path="preferences" element={<Preferences />} />
          <Route path="documents" element={<Documents />} />
          <Route path="subscription" element={<SubscriptionPlans />} />
        </Route>
        <Route
          path="/welcomeSubscriptionPlan"
          element={<WelcomeSubscriptionPlan />}
        />
      </Route>
      {!isAuthenticated && (
        <>
          <Route path="/login" element={<SignIn />} />
          <Route path="/success" element={<Success />} />
        </>
      )}
      {isAuthenticated && (
        <Route element={<PrivateLayout />}>
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/currentProjects" element={<CurrentProjects />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/statistics" element={<Statistics />} />
          <Route
            path="/partnershipRequest/:id"
            element={<PartnershipRequest />}
          />
          <Route path="/matchmaking-hub" element={<MatchmakingHub />} />
          <Route path="favorites" element={<FavoriteCompanies />} />
          <Route path="/userAccount" element={<UserAccount />}>
            <Route index element={<PersonalInfo />} />
            <Route path="/userAccount/userPayment" element={<UserPayment />} />
          </Route>
          <Route
            path="/userAccount/verification"
            element={<VerificationExplain />}
          />
          <Route
            path="/userAccount/verification/steps"
            element={<Verification />}
          />
          <Route path="/profile/:id" element={<Profile />}>
            <Route index element={<ProfileWork />} />
            <Route path="ourWork" element={<ProfileWork />} />
            <Route path="partners" element={<ProfilePartners />} />
            <Route path="projects" element={<ProfileProjects />} />
            <Route path="newsStories" element={<ProfileNewsStories />} />
            <Route path="aboutUs" element={<ProfileAboutUs />} />
          </Route>
          <Route path="/submitDocuments" element={<SubmitDocument />} />
          <Route path="/allProjects" element={<AllProjects />} />
          <Route path="/project/:id" element={<Project />} />
        </Route>
      )}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};
