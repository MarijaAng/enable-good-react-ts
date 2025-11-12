import React from "react";
import type { Project } from "./project";
import type { Company } from "./company";

export interface CardProps {
  backgroundColor?: string;
  color?: string;
  children?: React.ReactNode;
  className?: string;
}

export interface Card extends CardProps {
  title?: string;
  subtitle?: string;
  description?: string;
  buttonText?: string;
  imageUrl?: string;
  buttonPosition?: "center" | "right";
  onButtonClick?: () => void;
}

export type SubscriptionPlan = {
  title: string;
  subtitle?: string;
  price: string;
  whatYouCanDo?: string[];
  features: string[];
  highlight?: boolean;
  mostPopular?: boolean;
};

export type ImpactReportingCardProps = {
  title: string;
  imageUrl: string;
  description: string;
};

export type UploadFieldProp = {
  title?: string;
  subtitle?: string;
  description?: string;
  uploadType: string;
};

export type PostCardProps = {
  userName: string;
  companyName: string;
  imageUrl?: string;
  text?: string;
  userAvatar?: string;
  date: string;
};

export type CardWithBadgeProps = {
  showCompanyActions?: boolean;
  showProjectActions?: boolean;
  data: Company | Project;
};

export type Testimonial = {
  id: string;
  shortTitle: string;
  description: string;
  name: string;
  location: string;
  matchingRate: number;
  imageUrl: string;
};
