export interface Project {
  id: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  impact: string;
  location: string;
  startDate: string;
  teamContacts: TeamContact[];
  companiesInvolved: string[];
  imageUrl: string;
  sdgs: string[];
  esg: string;
  industry: string;
}

export interface TeamContact {
  name: string;
  company: string;
}
