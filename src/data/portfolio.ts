import { narrationScripts } from "./narration";

export type DestinationId =
  | "origin"
  | "daxi"
  | "vrex"
  | "haxelo"
  | "philosophy"
  | "technology"
  | "contests"
  | "contact";

export type CompanyId = "daxi" | "vrex" | "haxelo";

export type TechGroupId =
  | "backend"
  | "frontend"
  | "cloud"
  | "databases"
  | "testing"
  | "architecture";

export interface TimelineMilestone {
  period: string;
  title: string;
  detail: string;
}

export interface Achievement {
  id: string;
  title: string;
  summary: string;
  visualization:
    | "ecommerce-flow"
    | "vrex-realtime"
    | "ad-request"
    | "dsp-modes"
    | "hot-path"
    | "k6-load"
    | "aws-infra"
    | "leadership";
}

export interface CompanyStory {
  id: CompanyId;
  name: string;
  period: string;
  industry: string;
  role: string;
  accent: string;
  logo: string;
  introduction: string;
  narrationSrc: string;
  timeline: TimelineMilestone[];
  achievements: Achievement[];
  technologies: string[];
  growth: string;
}

export interface Destination {
  id: DestinationId;
  label: string;
  shortLabel: string;
  kind: "origin" | "company" | "chapter" | "contact";
  t: number;
  accent: string;
}

export interface TechnologyItem {
  name: string;
  group: TechGroupId;
  context: string;
}

export const profile = {
  name: "Beka Khelidze",
  title: "Senior Full Stack Engineer",
  location: "Tbilisi, Georgia",
  years: "About 6 years",
  focus: "Backend engineering, systems, and infrastructure",
  email: "khelidzeb@gmail.com",
  linkedin: "https://www.linkedin.com/in/beqakhelidze",
  github: "https://github.com/beqakhelidze",
  cvPath: "/Beka_Khelidze_CV.pdf",
  introduction:
    "I am a Senior Full Stack Engineer with approximately 6 years of professional experience, primarily focused on backend engineering. I have worked across e-commerce, immersive technology, and AdTech.",
};

export const destinations: Destination[] = [
  {
    id: "origin",
    label: "The Start",
    shortLabel: "Start",
    kind: "origin",
    t: 0.02,
    accent: "#d7c4a3",
  },
  {
    id: "daxi",
    label: "Daxi",
    shortLabel: "Daxi",
    kind: "company",
    t: 0.18,
    accent: "#d4a574",
  },
  {
    id: "vrex",
    label: "Vrex Immersive",
    shortLabel: "Vrex",
    kind: "company",
    t: 0.36,
    accent: "#7ec8c3",
  },
  {
    id: "haxelo",
    label: "Haxelo",
    shortLabel: "Haxelo",
    kind: "company",
    t: 0.54,
    accent: "#e8d5a3",
  },
  {
    id: "philosophy",
    label: "Engineering Philosophy",
    shortLabel: "Philosophy",
    kind: "chapter",
    t: 0.68,
    accent: "#c9b8a0",
  },
  {
    id: "technology",
    label: "Technology Universe",
    shortLabel: "Stack",
    kind: "chapter",
    t: 0.78,
    accent: "#9eb7c9",
  },
  {
    id: "contests",
    label: "Competitive Programming",
    shortLabel: "Contests",
    kind: "chapter",
    t: 0.88,
    accent: "#c4a484",
  },
  {
    id: "contact",
    label: "Contact",
    shortLabel: "Contact",
    kind: "contact",
    t: 0.98,
    accent: "#f0e6d2",
  },
];

export const companies: CompanyStory[] = [
  {
    id: "daxi",
    name: "Daxi",
    period: "February 2021 – August 2022",
    industry: "E-commerce",
    role: "Frontend Engineer",
    accent: "#d4a574",
    logo: "/logos/daxi.jpg",
    introduction: narrationScripts.daxi,
    narrationSrc: "/audio/daxi.mp3",
    timeline: [
      {
        period: "February 2021",
        title: "Joined Daxi",
        detail:
          "Started professional software work on e-commerce applications and learned how production features serve real customers.",
      },
      {
        period: "2021",
        title: "Built user-facing storefront features",
        detail:
          "Implemented responsive interfaces with HTML, SCSS, JavaScript, Bootstrap, and jQuery across devices and browsers.",
      },
      {
        period: "2021 – 2022",
        title: "Connected frontend and backend work",
        detail:
          "Worked with PHP-based server-side rendering and application logic, gaining practical full-stack integration experience.",
      },
      {
        period: "August 2022",
        title: "Closed the foundation stage",
        detail:
          "Left with a working understanding of real-world delivery, business requirements, and the basics of building complete applications.",
      },
    ],
    achievements: [
      {
        id: "daxi-flow",
        title: "E-commerce request flow",
        summary:
          "A storefront action traveled from the browser through PHP application logic and back as a rendered page. The work was about making that path reliable for real shoppers.",
        visualization: "ecommerce-flow",
      },
    ],
    technologies: ["HTML", "SCSS", "JavaScript", "PHP", "Bootstrap", "jQuery"],
    growth:
      "Daxi taught me the foundations: how a product is used, how interfaces behave on real devices, and how frontend work depends on server-side logic. It was the start of thinking about software as a business system.",
  },
  {
    id: "vrex",
    name: "Vrex Immersive Inc.",
    period: "August 2022 – January 2025",
    industry: "Immersive technology",
    role: "Full Stack Engineer",
    accent: "#7ec8c3",
    logo: "/logos/vrex.jpg",
    introduction: narrationScripts.vrex,
    narrationSrc: "/audio/vrex.mp3",
    timeline: [
      {
        period: "August 2022",
        title: "Joined Vrex Immersive",
        detail:
          "Moved into immersive technology and began building systems that connect software with VR devices.",
      },
      {
        period: "2022 – 2023",
        title: "Developed backend APIs for VR experiences",
        detail:
          "Built Node.js and NestJS REST APIs to manage VR experiences and update videos, images, and text on connected devices.",
      },
      {
        period: "2023 – 2024",
        title: "Worked across backend and frontend",
        detail:
          "Built React interfaces so users could configure VR experiences and manage the content delivered to devices.",
      },
      {
        period: "2023 – 2024",
        title: "Implemented real-time communication",
        detail:
          "Handled WebRTC peer-to-peer connection setup and signaling for real-time communication between devices.",
      },
      {
        period: "January 2025",
        title: "Strengthened backend and delivery practice",
        detail:
          "Contributed to cloud infrastructure and CI/CD pipelines for reliable deployments across environments.",
      },
    ],
    achievements: [
      {
        id: "vrex-realtime",
        title: "Devices, APIs, and real-time communication",
        summary:
          "Backend services managed VR experience content. React interfaces configured what devices displayed. WebRTC handled peer-to-peer connection setup and signaling between devices.",
        visualization: "vrex-realtime",
      },
    ],
    technologies: [
      "Node.js",
      "TypeScript",
      "NestJS",
      "React",
      "MySQL",
      "Azure",
      "WebRTC",
      "CI/CD",
    ],
    growth:
      "Vrex is where backend engineering became the center of my work. I learned how APIs, connected devices, and real-time communication have to stay coordinated, and how frontend tools support that system.",
  },
  {
    id: "haxelo",
    name: "Haxelo",
    period: "February 2025 – November 2026",
    industry: "AdTech",
    role: "Senior Full Stack Engineer, backend-focused",
    accent: "#e8d5a3",
    logo: "/logos/haxelo.jpg",
    introduction: narrationScripts.haxelo,
    narrationSrc: "/audio/haxelo.mp3",
    timeline: [
      {
        period: "February 2025",
        title: "Joined Haxelo",
        detail:
          "Started senior backend-focused work on advertising infrastructure for SSPs, DSPs, and Unity game SDK integrations.",
      },
      {
        period: "2025",
        title: "Built SSP request orchestration",
        detail:
          "Worked on Unity game SDK requests through API Gateway and AWS Lambda, integrating multiple DSP connections.",
      },
      {
        period: "2025",
        title: "Added waterfall and parallel DSP execution",
        detail:
          "Implemented a switch that let the business choose sequential or concurrent DSP request execution.",
      },
      {
        period: "2025 – 2026",
        title: "Optimized hot backend paths",
        detail:
          "Separated hot-path Lambda functionality, removed unnecessary dependencies, and introduced Redis caching.",
      },
      {
        period: "2025 – 2026",
        title: "Validated performance with k6",
        detail:
          "Ran load tests against the backend, including one recorded test of 213,924 requests over about 1 hour and 10 minutes.",
      },
      {
        period: "2025 – 2026",
        title: "Took ownership of infrastructure and the team",
        detail:
          "Worked with AWS CDK across Lambda, API Gateway, data stores, and related services, and led a team of about five people.",
      },
    ],
    achievements: [
      {
        id: "haxelo-ad-request",
        title: "High-performance advertising infrastructure",
        summary:
          "Unity Game SDK requests entered through API Gateway, ran in Lambda, and were orchestrated across DSP integrations before an ad response returned.",
        visualization: "ad-request",
      },
      {
        id: "haxelo-dsp-modes",
        title: "Parallel vs. waterfall DSP requests",
        summary:
          "Waterfall queried DSPs sequentially. Parallel queried multiple DSPs concurrently, then collected and evaluated responses. The switch gave the business control over demand and fill opportunities.",
        visualization: "dsp-modes",
      },
      {
        id: "haxelo-hot-path",
        title: "Backend performance optimization",
        summary:
          "Three heavily used endpoints were optimized by isolating the hot path, removing unnecessary TypeORM and HTTP dependencies from that path, adding Redis caching, and cutting extra processing overhead.",
        visualization: "hot-path",
      },
      {
        id: "haxelo-k6",
        title: "Load testing and scalability",
        summary:
          "k6 was used to validate backend performance. One recorded test ran 213,924 requests over approximately 1 hour and 10 minutes.",
        visualization: "k6-load",
      },
      {
        id: "haxelo-infra",
        title: "Infrastructure and cloud engineering",
        summary:
          "AWS CDK work covered Lambda, API Gateway, RDS PostgreSQL, ElastiCache, OpenSearch, SES, provisioned concurrency, and broader cloud infrastructure management.",
        visualization: "aws-infra",
      },
      {
        id: "haxelo-lead",
        title: "Technical ownership and leadership",
        summary:
          "Led a team of approximately five people: technical direction, coordination, stakeholder communication, architectural decisions, requirement breakdown, and ownership from requirements to delivery.",
        visualization: "leadership",
      },
    ],
    technologies: [
      "TypeScript",
      "Node.js",
      "AWS Lambda",
      "API Gateway",
      "PostgreSQL",
      "TypeORM",
      "Redis",
      "AWS CDK",
      "OpenRTB",
      "Jest",
      "k6",
      "AWS infrastructure",
    ],
    growth:
      "Haxelo moved my work from application development toward infrastructure, performance, and system architecture. I learned to treat request paths, cloud resources, and team delivery as one engineering problem.",
  },
];

export const philosophy = {
  title: "Engineering Philosophy",
  intro:
    "I care about systems that stay understandable after the first release. The goal is software that can be changed, measured, and trusted under real traffic.",
  principles: [
    {
      title: "Understand the business first",
      detail:
        "I start with the requirement and the constraint behind it. Architecture is useful when it serves a real product decision.",
    },
    {
      title: "Clean architecture and clear boundaries",
      detail:
        "Business logic should stay separate from transport, storage, and vendor details so the system can change without rewriting the core.",
    },
    {
      title: "SOLID where it earns its keep",
      detail:
        "I use SOLID to keep responsibilities clear. I do not add layers that the current problem does not need.",
    },
    {
      title: "Performance-first thinking",
      detail:
        "Hot paths deserve special treatment. Unnecessary work, extra dependencies, and uncached repeated reads become expensive at scale.",
    },
    {
      title: "Simplicity over unnecessary abstraction",
      detail:
        "The simplest correct design is easier to operate, test, and hand to another engineer.",
    },
    {
      title: "Maintainability",
      detail:
        "Code is read more often than it is written. Naming, module boundaries, and versioning matter because other people will live with the result.",
    },
    {
      title: "Reliability",
      detail:
        "A feature is not done if it fails quietly. Timeouts, fallbacks, and predictable failure modes belong in the design.",
    },
    {
      title: "Observability",
      detail:
        "If a system cannot be inspected, it cannot be trusted. Logs, metrics, and load tests are part of engineering, not an afterthought.",
    },
  ],
};

export const technologies: TechnologyItem[] = [
  {
    name: "TypeScript",
    group: "backend",
    context: "Primary language for backend services and shared application logic.",
  },
  {
    name: "Node.js",
    group: "backend",
    context: "Runtime for APIs, request orchestration, and service workloads.",
  },
  {
    name: "NestJS",
    group: "backend",
    context: "Used at Vrex to structure REST APIs for VR experience management.",
  },
  {
    name: "REST APIs",
    group: "backend",
    context: "Interface between clients, devices, and backend services.",
  },
  {
    name: "OpenRTB",
    group: "backend",
    context: "Advertising protocol used in Haxelo SSP and DSP request flows.",
  },
  {
    name: "WebRTC",
    group: "backend",
    context: "Peer-to-peer connection setup and signaling between devices at Vrex.",
  },
  {
    name: "React",
    group: "frontend",
    context: "Used to build interfaces for configuring VR experiences and managing device content.",
  },
  {
    name: "Next.js",
    group: "frontend",
    context: "Part of my frontend toolkit for modern React applications.",
  },
  {
    name: "JavaScript",
    group: "frontend",
    context: "Foundation of the Daxi storefront work and later frontend features.",
  },
  {
    name: "HTML / SCSS",
    group: "frontend",
    context: "Used at Daxi to build responsive e-commerce interfaces.",
  },
  {
    name: "AWS Lambda",
    group: "cloud",
    context: "Hot-path compute for Haxelo advertising request handling.",
  },
  {
    name: "API Gateway",
    group: "cloud",
    context: "Entry point for Unity game SDK requests into the Haxelo SSP flow.",
  },
  {
    name: "AWS CDK",
    group: "cloud",
    context: "Infrastructure as code for AWS environments and deployments.",
  },
  {
    name: "Azure",
    group: "cloud",
    context: "Cloud platform used during the Vrex period.",
  },
  {
    name: "Docker",
    group: "cloud",
    context: "Containerization for consistent environments and delivery.",
  },
  {
    name: "CI/CD",
    group: "cloud",
    context: "Pipelines that supported reliable deployments across environments.",
  },
  {
    name: "PostgreSQL",
    group: "databases",
    context: "Relational store used with TypeORM in Haxelo services.",
  },
  {
    name: "Redis",
    group: "databases",
    context: "Caching layer introduced on hot backend paths at Haxelo.",
  },
  {
    name: "MySQL",
    group: "databases",
    context: "Database used with Vrex backend services.",
  },
  {
    name: "OpenSearch",
    group: "databases",
    context: "AWS search and analytics service in the Haxelo infrastructure set.",
  },
  {
    name: "Jest",
    group: "testing",
    context: "Automated tests for backend behavior.",
  },
  {
    name: "k6",
    group: "testing",
    context: "Load testing tool used to validate Haxelo backend performance.",
  },
  {
    name: "Distributed systems",
    group: "architecture",
    context: "Designing services that coordinate across networks, devices, and cloud resources.",
  },
  {
    name: "Clean architecture",
    group: "architecture",
    context: "Keeping business rules independent from frameworks and infrastructure.",
  },
  {
    name: "DDD",
    group: "architecture",
    context: "Used to organize business logic and define service boundaries.",
  },
];

export const techGroups: { id: TechGroupId; label: string }[] = [
  { id: "backend", label: "Backend" },
  { id: "frontend", label: "Frontend" },
  { id: "cloud", label: "Cloud & Infrastructure" },
  { id: "databases", label: "Databases" },
  { id: "testing", label: "Testing & Performance" },
  { id: "architecture", label: "Architecture & Engineering" },
];

export const contests = {
  title: "Competitive Programming",
  intro:
    "Before and alongside professional engineering, I trained through competitive programming. My first language was C++. That work built the habit of solving problems under constraints, which still shapes how I approach systems.",
  highlights: [
    {
      period: "First language",
      title: "C++",
      detail:
        "C++ was my first programming language. I used it for problem solving, algorithms, and contest work.",
    },
    {
      period: "2020",
      title: "ACM-ICPC Semi-Finalist",
      detail:
        "Reached the ACM-ICPC semi-finals, competing in collegiate programming contests.",
    },
    {
      period: "2021",
      title: "ACM-ICPC Semi-Finalist",
      detail:
        "Returned to the ACM-ICPC semi-finals the following year.",
    },
    {
      period: "Contributor",
      title: "aiasoft.ge",
      detail:
        "I am one of the contributors to aiasoft.ge, a Georgian competitive programming platform with problems, contests, and an online compiler.",
    },
  ],
  site: "https://www.aiasoft.ge",
};

export function getCompany(id: CompanyId) {
  return companies.find((company) => company.id === id);
}

export function getDestination(id: DestinationId) {
  return destinations.find((destination) => destination.id === id);
}
