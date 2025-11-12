import { z } from "zod";

const roles = ["ngo", "company"] as const;
const partnershipGoals = [
  "Find partners",
  "Join projects",
  "Share knowledge",
] as const;
export const sdgs = [
  "No Poverty",
  "Zero Hunger",
  "Good Health and Well-Being",
  "Quality Education",
  "Gender Equality",
  "Clean Water and Sanitation",
  "Affordable and Clean Energy",
  "Decent Work and Economic Growth",
  "Industry, Innovation and Infrastructure",
  "Responsible Consumption and Production",
  "Climate Action",
  "Life Below Water",
  "Life on Land",
  "Peace, Justice and Strong Institutions",
  "Partnerships for the Goals",
  "Reduced Inequalities",
  "Sustainable Cities and Communities",
] as const;
const partnerTypes = ["Companies", "NGOs", "Just exploring"] as const;
export const esgTypes = ["Environmental", "Social", "Governance"] as const;
const locations = ["Local-only", "Regional", "Global partnerships"] as const;
const durations = [
  "One-time collaboration",
  "Short-term",
  "Project-based",
] as const;
const plans = ["Starter", "Growth", "Impact"] as const;

export const stepsSchema = [
  z.object({
    role: z.enum(roles),
  }),

  z.object({
    organizationName: z.string().trim().min(2, "Organization name is required"),
    countryRegion: z.string().min(1, "Country/Region is required"),
    focusArea: z.string().min(1, "Focus area is required"),
    website: z.string().optional(),
    registeredCharityNumber: z
      .string()
      .min(1, "Registered charity number is required"),
    organizationSize: z.string().min(1, "Organization size is required"),
    email: z.email("Invalid email address"),
    partnershipGoals: z
      .array(z.enum(partnershipGoals))
      .min(1, "Select at least one partnership goal"),
    shortDescription: z.string().max(300).optional(),
    sdgs: z.array(z.enum(sdgs)).min(3, "Select at least 3 SDGs"),
  }),

  z.object({
    partnerType: z.enum(partnerTypes).optional(),
    esg: z.enum(esgTypes).optional(),
    location: z.enum(locations).optional(),
    duration: z.enum(durations).optional(),
  }),

  z.object({
    documents: z.string().optional(),
  }),

  z.object({
    plan: z.enum(plans),
  }),
];

export const fullSchema = stepsSchema.reduce((acc, schema) =>
  acc.merge(schema)
);
