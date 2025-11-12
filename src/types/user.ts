export interface User {
  id: string;
  role: string;
  organizationName: string;
  country: string;
  focusArea: string;
  website: string;
  registeredCharityNumber: string;
  organizationSize: string;
  email: string;
  partnershipGoals: string[];
  shortDescription: string | "";
  sdgs: string[];
  partnerType: string;
  esg: string[];
  duration: string;
  documents: string;
  plan: string;
  savedProjects: any[];
  savedCompanies: any[];
  password: string;
}
