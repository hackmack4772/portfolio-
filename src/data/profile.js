import { calculateExperience } from "../utils/experience.js";

// Canonical profile from the existing CV sync script; shared by the site and sync tooling.
export const SOCIAL = {
  github: "https://github.com/hackmack4772",
  linkedin: "https://www.linkedin.com/in/aamir-saleem-lone/",
  twitter: "https://twitter.com/hackmack4772",
  instagram: "https://www.instagram.com/aamir-saleem-lone",
};

export const SUMMARY =
  `Software Engineer with ${calculateExperience().displayYears} years of experience building enterprise-scale web applications and ` +
  "distributed systems. Currently engineering a loyalty platform at Comviva serving 1M+ " +
  "users across 15-20 microservices (Node.js, TypeScript, GraphQL, PostgreSQL, Kafka, " +
  "Redis, Camunda BPM). Designed enterprise RBAC covering ~90 APIs with automated " +
  "authorization validation; modernized a legacy frontend to React 19 + Vite. Previously " +
  "shipped CRM, healthcare, survey, and real-time streaming products end to end.";

export const EXPERIENCE = [
  {
    company: "Comviva",
    position: "Software Engineer",
    period: "Oct 2025 - Present",
    location: "Bengaluru",
    description:
      "Enterprise loyalty platform serving 1M+ users across 15-20 microservices. Engineer " +
      "campaign import/export, product catalogue, tiers, milestones and Kafka-driven " +
      "notification personalization; currently implementing the referral system (Node.js, " +
      "FeathersJS, GraphQL, PostgreSQL, Redis, Camunda BPM). Designed complete enterprise " +
      "RBAC covering GET/POST/PUT/DELETE across ~90 APIs on interdependent microservices, " +
      "closing unprotected-endpoint gaps, and built an automation script validating " +
      "authorization across all ~90 endpoints from token, email and club inputs - sharply " +
      "cutting manual verification, recognized by the Senior Technical Lead. Modernized the " +
      "enterprise PWA from Create React App to React 19 + Vite with TypeScript. Design REST " +
      "APIs and LLDs, contribute to HLD, and own production support: hotfixes, UAT, SQL " +
      "optimization, Kafka and Redis debugging.",
  },
  {
    company: "Shine Dezign Infonet",
    position: "Full Stack Developer",
    period: "Jan 2023 - Sep 2025",
    location: "Mohali",
    description:
      "CRM, healthcare, education, survey and real-time streaming products. Designed and " +
      "maintained production REST APIs and microservices serving thousands of users " +
      "(Node.js, Express.js, Laravel, Lumen; MongoDB, MySQL). Built real-time features: " +
      "Zoom SDK meetings with language interpretation and grid view, and an Nginx RTMP to " +
      "HLS live streaming platform with React playback. Developed CRM modules (content " +
      "libraries, template builder, email tracking, smart lists) and a dynamic Survey " +
      "Builder with conditional logic and live analytics. Deployed to AWS with Docker and " +
      "CI/CD; wrote unit and integration tests that reduced production bugs; introduced " +
      "TypeScript and Kubernetes to the team.",
  },
  {
    company: "Shine Dezign Infonet",
    position: "Full Stack Intern",
    period: "Sep 2022 - Dec 2022",
    location: "Mohali",
    description: "Built testing tools and healthcare features using React, Laravel Blade, MySQL and MongoDB.",
  },
];

export const EDUCATION = [
  {
    institution: "Swami Vivekanand Institute of Engineering & Technology",
    degree: "Master of Computer Applications (MCA)",
    year: "2023 - 2025",
    score: "CGPA: 7.89/10",
    note: "Completed while working full-time",
  },
  {
    institution: "RIMT University",
    degree: "Bachelor of Computer Applications (BCA)",
    year: "2019 - 2022",
    score: "CGPA: 9.08/10",
    note: "Certificate of Appreciation (2022)",
  },
];

// Grouped exactly as the CV groups them.
export const SKILL_GROUPS = {
  Backend: [
    "Node.js",
    "Express.js",
    "FeathersJS",
    "GraphQL",
    "REST APIs",
    "Laravel",
    "Lumen",
    "Microservices",
    "Event-Driven Architecture",
  ],
  Frontend: [
    "React.js",
    "TypeScript",
    "Redux",
    "Vite",
    "Tailwind CSS",
    "Bootstrap",
  ],
  "Data & Messaging": [
    "PostgreSQL",
    "MongoDB",
    "MySQL",
    "Redis",
    "Apache Kafka",
    "Camunda BPM",
    "Firebase",
  ],
  "Security & Real-Time": [
    "RBAC",
    "Keycloak",
    "JWT",
    "WebRTC",
    "Socket.IO",
    "Zoom SDK",
    "Nginx RTMP/HLS",
  ],
  "DevOps & Practice": [
    "Docker",
    "CI/CD",
    "AWS",
    "Kubernetes",
    "Git",
    "LLD / HLD",
    "Testing & UAT",
  ],
};

// Stacks for the Syki projects were read from the actual repos under
// C:\sourcecode, not assumed: syki-website (react, vite, tailwindcss,
// axios, react-router-dom), confrets_app (package name "syki": react-native,
// expo, zustand, axios), confrets_backend ("confessions_backend": express,
// mongoose, jsonwebtoken).
export const PROJECTS = [
  {
    id: "Enterprise Loyalty Platform",
    title: "Enterprise Loyalty Platform",
    category: "backend",
    description:
      "Campaigns, referrals, rewards, tiers and personalized notifications for 1M+ users " +
      "across 15-20 microservices. Includes enterprise RBAC across ~90 APIs and an " +
      "automated authorization-validation harness.",
    technologies: [
      "Node.js",
      "React.js",
      "TypeScript",
      "Keycloak",
      "Docker",
      "FeathersJS",
      "GraphQL",
      "PostgreSQL",
      "Apache Kafka",
      "Redis",
      "Camunda BPM",
    ],
    githubUrl: "",
    demoUrl: "",
    imageUrl: "",
  },
  {
    id: "Syki Website",
    title: "Syki - Marketing Site & Admin Console",
    category: "web",
    description:
      "Public marketing site and internal moderation dashboard for Syki, an anonymous " +
      "social app, built as one of two developers. The site opens shared confessions " +
      "straight from a link and routes visitors into the app or the right store. The " +
      "admin console gives the team no-code content moderation, usage analytics, " +
      "community management and instant feature flags - no release needed to change " +
      "behaviour.",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    githubUrl: "",
    demoUrl: "",
    imageUrl: "",
  },
  {
    id: "Sykii App",
    title: "Sykii - Anonymous Social Networking App",
    category: "mobile",
    description:
      "Cross-platform app letting users send anonymous confessions to people in their " +
      "contacts. Built the React Native client and the Node.js backend: core flows, " +
      "authentication, contact discovery, profiles and the REST API over MongoDB.",
    technologies: [
      "React Native",
      "Expo",
      "Zustand",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
    ],
    githubUrl: "",
    demoUrl: "",
    imageUrl: "",
  },
  {
    id: "React 19 enterprise migration",
    title: "Enterprise PWA migration",
    category: "web",
    date: "2026-05-01",
    description: "In April and May 2026, I moved a progressive web app from Create React App to React 19 and Vite. I consolidated shared styles and tuned the bundle across 50–100 screens.",
    technologies: ["React.js", "TypeScript", "Vite"],
    githubUrl: "", demoUrl: "", imageUrl: "",
  },
  {
    id: "Rive Streaming Platform",
    title: "Rive Streaming Platform",
    category: "web",
    description:
      "RTMP ingestion converted to HLS on Nginx, with React playback.",
    technologies: ["Nginx", "RTMP", "HLS", "React"],
    githubUrl: "",
    demoUrl: "",
    imageUrl: "",
  },
  {
    id: "OneSource Healthcare Platform",
    title: "OneSource Healthcare Platform",
    category: "web",
    description:
      "Doctor portal covering symposiums, surveys, expert ratings and JWT authentication.",
    technologies: ["Laravel", "React", "Redux", "MongoDB", "JWT"],
    githubUrl: "",
    demoUrl: "",
    imageUrl: "",
  },
  {
    id: "Zoom Meeting Tool",
    title: "Zoom Meeting Tool",
    category: "web",
    description:
      "Dynamic meeting lifecycle with language interpretation and grid view.",
    technologies: ["Zoom SDK", "Node.js", "React"],
    githubUrl: "",
    demoUrl: "",
    imageUrl: "",
  },
  {
    id: "Survey Builder",
    title: "Survey Builder",
    category: "web",
    description:
      "Dynamic survey builder with drag-and-drop composition, conditional logic and live analytics.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "",
    demoUrl: "",
    imageUrl: "",
  },
  {
    id: "CRM Platform",
    title: "CRM Platform",
    category: "web",
    description:
      "CRM modules: content libraries, template builder, email tracking and smart lists.",
    technologies: ["Node.js", "Express.js", "Laravel", "MySQL", "React"],
    githubUrl: "",
    demoUrl: "",
    imageUrl: "",
  },
];

export const PROFILE = {
  about: {
    name: "Aamir Saleem Lone",
    title: "Software Engineer",
    description: SUMMARY,
    photoURL: "/cyber/aamir-hacker-640.webp",
    experience: EXPERIENCE,
    education: EDUCATION,
  },
  contact: {
    email: "loneaamir6@gmail.com",
    phone: "+91 95965 81274",
    address: "Bengaluru, India",
    socialLinks: SOCIAL,
    resumeURL: "",
  },
  homeData: {
    name: "Aamir Saleem Lone",
    tagline: "Backend & Full-Stack Engineer",
    socialLinks: SOCIAL,
  },
  home2: {
    heading: "My journey",
    introduction: SUMMARY,
    imageUrl: "/cyber/journey-960.webp",
  },
  skills: Object.entries(SKILL_GROUPS).flatMap(([category, names]) =>
    names.map((name) => ({ id: name, name, category })),
  ),
  projects: PROJECTS,
  education: EDUCATION,
  colors: null,
};
