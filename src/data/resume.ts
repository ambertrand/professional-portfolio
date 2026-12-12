export const resume = {
  name: "Alexander M. Bertrand",
  title: "Full-Stack Software Engineer | Typescript, React, Node.js, AWS",
  email: "alex.m.bertrand@gmail.com",
  phone: "603.667.6807",
  phoneHref: "+16036676807",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/alex-bertrand/" },
    { label: "GitHub", href: "https://github.com/ambertrand" },
    { label: "Portfolio", href: "/" },
  ],
  summary:
    "Full-Stack Software Engineer with 5 years of experience designing, developing, and modernizing scalable web applications across frontend and backend systems. Proficient in TypeScript, React, Angular, Node.js, C#, Python, PHP and AWS, with hands-on experience in REST API development, serverless architecture, authentication, and cloud infrastructure. Experienced in delivering end-to-end features, modernizing legacy systems, and troubleshooting production applications. Focused on building secure, maintainable, high-performance solutions that enhance user experience and support business objectives.",
  skills: [
    {
      category: "Frontend",
      details:
        "React, Next.js, Typescript, React Native, Angular, StencilJS, Sass, Tailwind",
    },
    {
      category: "Backend",
      details:
        "Node.js, Express, Python, PHP, C#, .NET, RESTful API’s, Supabase (PostgreSQL), MySQL, SQL Server, MongoDB",
    },
    {
      category: "Cloud & Operations",
      details:
        "AWS CloudWatch, EC2 / RDS / EFS / Lambda / S3, Sentry, Pingdom, PostHog, Docker, CI/CD",
    },
    {
      category: "Security",
      details:
        "Authentication & Authorization, Role-based access control (RBAC), NIST-aligned password security",
    },
    {
      category: "Tools & Methodologies",
      details:
        "Git, VSCode, Postman, GitHub, Jira, Expo, Visual Studio, Agile, Waterfall",
    },
    {
      category: "CMS & eCommerce",
      details: "Umbraco, Magento, MODX, Drupal",
    },
  ],
  positions: [
    {
      company: "The ATOM Group",
      location: "Portsmouth, NH",
      role: "Software Engineer",
      dates: "June 2023 – October 2026",
      achievements: [
        "Engineered secure authentication and account-management workflows, implementing role-based access controls, domain whitelisting, automated organization association, and NIST-aligned password security to support secure user onboarding and account administration.",
        "Modernized a high-traffic gaming platform by migrating legacy PHP functionality to Angular, improving mobile responsiveness, application maintainability, and frontend architecture.",
        "Developed and maintained serverless backend services using Python and AWS Lambda, supporting scalable application functionality and production reliability through cloud-native architecture.",
        "Implemented and migrated production AWS infrastructure using EC2, RDS, and EFS, improving application scalability and fault isolation while integrating Pingdom monitoring to provide visibility into service availability.",
        "Diagnosed and resolved production application issues using AWS CloudWatch and Sentry, analyzing application logs, runtime errors, and system behavior to restore functionality and strengthen production reliability.",
        "Collaborated on integrating PostHog event tracking into an AI-powered resume analysis platform built with Next.js and Supabase, enabling visibility into user interactions, feature engagement, and application usage.",
        "Developed full-stack application modules supporting real-time role management and donor tracking, integrating user-facing interfaces with backend services and persistent data storage to streamline administrative workflows.",
      ],
    },
    {
      company: "SilverTech",
      location: "Manchester, NH",
      role: "Front-End Engineer I",
      dates: "December 2021 – June 2023",
      achievements: [
        "Developed reusable, framework-agnostic web components using TypeScript and StencilJS, supporting consistent UI functionality and maintainable frontend architecture across enterprise applications.",
        "Collaborated with designers, product managers, and backend engineers to translate business requirements and UI/UX designs into production-ready features, aligning technical implementations with user needs and product objectives.",
        "Contributed to Agile development cycles through peer code reviews, technical problem-solving, and iterative feature delivery, supporting maintainable code and consistent engineering practices across development teams.",
        "Delivered frontend features across multiple enterprise web applications, adapting implementations to diverse technical architectures, business requirements, and customer needs while maintaining consistent application functionality.",
      ],
    },
  ],
  education: [
    {
      institution: "University of New Hampshire",
      qualification: "Full Stack Web Development Certificate",
    },
    {
      institution: "University of New Hampshire",
      qualification: "Bachelors in Recreation Management & Policy",
      detail: "Minor: Business Administration",
    },
    {
      institution: "Umbraco",
      qualification: "Umbraco Certified Master",
    },
  ],
} as const;
