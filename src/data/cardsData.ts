import type {
  Card,
  ImpactReportingCardProps,
  UploadFieldProp,
  Testimonial,
} from "../types/card";

import type { SubscriptionPlan } from "../types/card";

export const featuresSectionCards: Card[] = [
  {
    title: "Intelligent Matching",
    description:
      "Connect with NGOs aligned to your ESG values and sustainable development goals",
    backgroundColor: "var(--color-green)",
    buttonText: "Learn More",
    buttonPosition: "center",
    color: "#ffff",
  },
  {
    title: "Global & Local Impact",
    backgroundColor: "var(--color-yellow)",
  },
  {
    imageUrl: "/images/features1.jpg",
    title: "Tiered Certification",
    description:
      "Bronze, Silver, and Gold certification levels for transparency and credibility",
    backgroundColor: "var(--color-blue)",
    color: "#ffff",
  },
  {
    imageUrl: "/images/features2.jpg",
    title: "End-to-End ESG Management",
    description:
      "Tools for reporting, collaborating, and integrating ESG data into financial statements",
    backgroundColor: "var(--color-blue)",
    color: "#ffff",
  },
  {
    title: "Streamlined Compliance",
    backgroundColor: "var(--color-yellow)",
  },
  {
    title: "End-to-End ESG Management",
    description:
      "Tools for reporting, collaborating, and integrating ESG data into financial statement",
    backgroundColor: "var(--color-green)",
    buttonText: "Learn More",
    buttonPosition: "center",
    onButtonClick() {
      console.log("Hello");
    },
    color: "#ffff",
  },
];

export const HowItWorksSectionCards: Card[] = [
  {
    imageUrl: "/images/howitworks1.jpg",
    title: "Define your ESG goals",
    description:
      "Identify your sustainability priorities and ESG KPIs within the platform",
  },
  {
    imageUrl: "/images/howitworks2.jpg",
    title: "Discover compatible NGOs",
    description:
      "Browse through verified NGO profiles that match your values and objectives",
  },
  {
    imageUrl: "/images/howitworks1.jpg",
    title: "Define your ESG goals",
    description:
      "Identify your sustainability priorities and ESG KPIs within the platform",
  },
  {
    imageUrl: "/images/howitworks2.jpg",
    title: "Discover compatible NGOs",
    description:
      "Browse through verified NGO profiles that match your values and objectives",
  },
];

export const ImpactSectionCards: Card[] = [
  {
    title: "500+",
    subtitle: "Organizations",
    description: "NGOs and companies actively collaborating on our platform.",
    backgroundColor: "var(--color-yellow)",
  },
  {
    title: "$10.2M",
    subtitle: "NGOs",
    description: "NGOs and companies actively collaborating on our platform.",
    backgroundColor: "var(--color-coral)",
  },
  {
    title: "1.5M+",
    subtitle: "Organizations",
    description: "NGOs and companies actively collaborating on our platform.",
    backgroundColor: "var(--color-mint)",
  },
];

export const ImpactSectionCards2: Card[] = [
  {
    title: "3.200",
    subtitle: "Farmers Trained",
    description:
      "Local coffee growers are gaining hands-on skills in sustainable and climate-smart farming methods.",
    backgroundColor: "var(--color-yellow)",
  },
  {
    title: "870 ha",
    subtitle: "Land Converted to Sustainable Practices",
    description:
      "Farming areas are being restored using techniques that improve soil health and biodiversity.",
    backgroundColor: "var(--color-coral)",
  },
  {
    title: "15",
    subtitle: "Training Hubs Established",
    description:
      "Local resource centers are enabling continuous learning, seed distribution, and peer-to-peer support.",
    backgroundColor: "var(--color-mint)",
  },
];

export const companyPlans: SubscriptionPlan[] = [
  {
    title: "Explorer",
    price: "20$/month",
    features: [
      "NGO discovery & filtering",
      "Standard match suggestions (up to 5/org per month)",
      "Basic project dashboard",
    ],
    whatYouCanDo: [
      "Complete your NGO profile",
      "Get up to 3 curated match suggestions monthly",
      "Make your mission visible to purpose-driven companies",
    ],
  },
  {
    title: "Collaborator",
    price: "50$/month",
    features: [
      "Everything in Matcher",
      "Collaborative project workspace (tasks, timelines, file-sharing)",
      "Custom branding on joint initiatives",
    ],
    highlight: true,
    mostPopular: true,
    whatYouCanDo: [
      "Complete your NGO profile",
      "Get up to 3 curated match suggestions monthly",
      "Make your mission visible to purpose-driven companies",
    ],
  },
  {
    title: "Leader",
    price: "80$/month",
    features: [
      "Everything in Collaborator",
      "Advanced ESG-alignment toolkit (goal-setting & tracking)",
      "Executive analytics reports & quarterly business reviews",
      "Dedicated account manager",
    ],
    whatYouCanDo: [
      "Complete your NGO profile",
      "Get up to 3 curated match suggestions monthly",
      "Make your mission visible to purpose-driven companies",
    ],
  },
];

export const ngoPlans: SubscriptionPlan[] = [
  {
    title: "Starter",
    subtitle:
      "Thanks for subscribing — Great for visibility and early match opportunities.",
    price: "20$/month",
    features: [
      "Directory listing with logo & mission",
      "Access to corporate partnership applications",
      "Up to 3 match suggestions per month",
    ],
    whatYouCanDo: [
      "Complete your NGO profile",
      "Get up to 3 curated match suggestions monthly",
      "Make your mission visible to purpose-driven companies",
    ],
  },
  {
    title: "Growth",
    subtitle:
      "Thanks for subscribing — let’s grow your network and collaborate on projects that matter.",
    price: "50$/month",
    features: [
      "Everything in Starter",
      "Priority visibility in NGO search",
      "Unlimited match suggestions",
      "Access to collaboration tools (shared docs, comments)",
    ],
    whatYouCanDo: [
      "Apply to open corporate partnership opportunities",
      "Receive unlimited match suggestions",
      "Collaborate with companies using shared docs & comments",
    ],
    highlight: true,
    mostPopular: true,
  },
  {
    title: "Impact",
    subtitle:
      "Ready to scale your mission, prove your results, and lead change.",
    price: "80$/month",
    features: [
      "Everything in Growth",
      "Impact reporting dashboard",
      "Downloadable analytics (PDF/CSV)",
      "Invitation to curated campaigns",
      "Priority support & onboarding help",
    ],
    whatYouCanDo: [
      "Access your impact reporting dashboard",
      " Download insights in PDF / CSV",
      " Join curated campaigns and get priority visibility",
      "Connect with onboarding support",
    ],
  },
];

export const impactReportingCards: ImpactReportingCardProps[] = [
  {
    title: "Urban Foodbank Network Q1 2025 Outcome Summary",
    description: "Fed 150,000 individuals through community kitchens.",
    imageUrl: "/images/impactReporting1.png",
  },
  {
    title: "Water Access Project Spring 2025 Field Report",
    description: "Installed 75 clean-water wells in rural Kenya.",
    imageUrl: "/images/impactReporting2.png",
  },
  {
    title: "Urban Foodbank Network Q1 2025 Outcome Summary",
    description: "Fed 150,000 individuals through community kitchens.",
    imageUrl: "/images/impactReporting1.png",
  },
  {
    title: "Urban Foodbank Network Q1 2025 Outcome Summary",
    description: "Fed 150,000 individuals through community kitchens.",
    imageUrl: "/images/impactReporting3.png",
  },
];

export const AboutValuesCardsData: Card[] = [
  {
    imageUrl: "/images/kindness.png",
    description: "Kindness",
  },
  {
    imageUrl: "/images/integrity.png",
    description: "Integrity",
  },
  {
    imageUrl: "/images/respect.png",
    description: "Respect",
  },
  {
    imageUrl: "/images/inclusivity.png",
    description: "Inclusivity",
  },
  {
    imageUrl: "/images/transparency.png",
    description: "Transparency",
  },
];

export const RequiredDocumentsUpload: UploadFieldProp[] = [
  {
    title: "Give your profile credibility and a visual identity.",
    subtitle: "Upload organization logo",
    description: "Your logo helps others recognize and remember you",
    uploadType: "Accepted: PNG, JPG, SVG",
  },
  {
    title: "Upload a cover team photo / project image",
    subtitle: "Upload a Cover or Highlight Image",
    description: "Make your profile feel real with a human touch.",
    uploadType: "Accepted: PNG, JPG, SVG",
  },
  {
    title: "Certificate of Registration",
    subtitle: "Certificate of Registration",
    uploadType: "Certificate of Registration ",
  },
];

export const OptionalDocumentsUpload: UploadFieldProp[] = [
  {
    subtitle: "Board Member List & IDs",
    uploadType: "Board Member List & IDs",
  },
  {
    subtitle: "Tax-Exempt Certification",
    uploadType: "Tax-Exempt Certification ",
  },
  {
    subtitle: "Donor / Funding Agreements",
    uploadType: "Donor / Funding Agreements",
  },
];

export const TestimonialsData: Testimonial[] = [
  {
    id: "test-1",
    shortTitle: "Outstanding Collaboration with the Right Partners",
    description:
      "Working through the platform allowed us to connect with companies that genuinely share our mission and values. The entire process was smooth, transparent, and highly effective, making it easy to establish meaningful partnerships quickly.",
    name: "Elena Markovic",
    location: "Serbia",
    matchingRate: 92,
    imageUrl: "/images/videoPerson.png",
  },
  {
    id: "test-2",
    shortTitle: "Connecting to Projects That Truly Matter",
    description:
      "The platform helped us identify organizations that are genuinely interested in supporting our health initiatives. Thanks to this collaboration, we are already working on two impactful programs that will benefit the communities we serve.",
    name: "Carlos Herrera",
    location: "Spain",
    matchingRate: 88,
    imageUrl: "/images/impactReporting1.png",
  },
  {
    id: "test-3",
    shortTitle: "Efficient Matching for Maximum Impact",
    description:
      "The matching system connected us with organizations that truly understand the challenges our local communities face. Within a short period, we received the support needed to launch a new project that promises tangible results.",
    name: "Maja Petrovska",
    location: "North Macedonia",
    matchingRate: 95,
    imageUrl: "/images/videoPerson1.png",
  },
  {
    id: "test-4",
    shortTitle: "A Highly Valuable and Rewarding Experience",
    description:
      "The platform encouraged us to create new partnerships and exchange knowledge with organizations across different countries. The experience was intuitive, productive, and provided opportunities that significantly enhanced our projects.",
    name: "Jonas Berglund",
    location: "Sweden",
    matchingRate: 90,
    imageUrl: "/images/howitworks1.jpg",
  },
  {
    id: "test-5",
    shortTitle: "Supportive Platform Enabling Growth",
    description:
      "As a small organization, finding the right partners was crucial. This platform delivered excellent matches, connecting us with organizations that align with our goals and opening up new opportunities for growth and impact.",
    name: "Sofia Dimitriou",
    location: "Greece",
    matchingRate: 87,
    imageUrl: "/images/videoPerson2.png",
  },
];
