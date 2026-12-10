export type Experience = {
  company: string;
  location: string;
  role: string;
  dates: string;
  contributions: readonly string[];
};

export const experience: readonly Experience[] = [
  {
    company: "The ATOM Group",
    location: "Portsmouth, NH",
    role: "Software Engineer",
    dates: "June 2023 – October 2026",
    contributions: [
      "Engineered secure authentication and account-management workflows, including role-based access controls, domain whitelisting, automated organization association, and NIST-aligned password security.",
      "Modernized legacy PHP functionality to Angular for a gaming platform, improving mobile responsiveness, maintainability, and frontend architecture.",
      "Developed and maintained serverless backend services using Python and AWS Lambda.",
      "Implemented and migrated production AWS infrastructure using EC2, RDS, and EFS, and integrated Pingdom monitoring.",
      "Diagnosed production issues using AWS CloudWatch and Sentry.",
      "Collaborated on PostHog event tracking for an AI-powered résumé analysis platform built with Next.js and Supabase.",
      "Developed full-stack modules for role management and donor tracking, connecting interfaces with backend services and persistent data storage.",
    ],
  },
  {
    company: "SilverTech",
    location: "Manchester, NH",
    role: "Front-End Engineer I",
    dates: "December 2021 – June 2023",
    contributions: [
      "Developed reusable, framework-agnostic web components using TypeScript and StencilJS.",
      "Worked with design, product, and backend teams to implement production features from business requirements and UI/UX designs.",
      "Contributed to Agile development through peer reviews, technical problem-solving, and iterative feature delivery.",
      "Delivered frontend features across enterprise web applications with differing architectures and customer requirements.",
    ],
  },
];
