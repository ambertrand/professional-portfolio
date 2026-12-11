import {
  Layers,
  ShieldCheck,
  Cloud,
  RefreshCw,
  Server,
  type LucideIcon,
  ChartNoAxesCombined,
} from "lucide-react";

export type Experience = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const experience: readonly Experience[] = [
  {
    icon: ShieldCheck,
    title: "Security",
    description:
      "Designed and built secure authentication and account management workflows with role-based access controls and NIST-aligned password security.",
  },
  {
    icon: RefreshCw,
    title: "Application Modernization",
    description:
      "Transformed a legacy application through framework migrations to improve mobile responsiveness, maintainability, and overall frontend architecture.",
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    description:
      "Migrated production applications to distributed AWS infrastructure to improve scalability, fault tolerance, and high availability.",
  },
  {
    icon: Layers,
    title: "End-to-End",
    description:
      "Engineered end-to-end application features by integrating user-facing interfaces, backend services, and databases to streamline workflows.",
  },
  {
    icon: Server,
    title: "Serverless",
    description:
      "Developed scalable serverless backend services using Python and AWS Lambda to support reliable cloud-native applications.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Product Analytics & Insights",
    description:
      "Integrated event tracking and analytics to provide actionable insights into user behavior and feature engagement.",
  },
];
