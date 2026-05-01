import { currentExperienceYears } from "../career";

const en = {
  nav: {
    about: "About",
    skills: "Skills",
    experience: "Experience",
    contact: "Contact",
    profileTimeline: "Profile & Timeline",
    workShowcase: "Projects",
  },
  theme: {
    light: "Light Mode",
    dark: "Dark Mode",
  },
  hero: {
    roleLabel: `AI Product Manager · ${currentExperienceYears} Years`,
    primaryCta: "More Info",
    secondaryCta: "Contact Me",
  },
  about: {
    title: "About",
    summary:
      "A hybrid product and engineering professional with several years as a backend engineer before transitioning to product management. Skilled at bridging technical depth with business scenarios, balancing business goals, user value, and technical feasibility.",
    summary2:
      "As a Senior Product Manager, led multiple 0-to-1 core modules including AI automation features, data analytics dashboards, intelligent recommendation systems, and supply chain finance products. Received Outstanding Employee award.",
    summary3:
      "Previous backend experience building logistics/warehouse systems, marketing platforms, and ELK analytics stacks. This engineering background enables identification of implementation cost and risk early in the requirements phase, accelerating product delivery.",
    summaryHighlightWords: [
      "product",
      "engineering",
      "backend engineer",
      "AI",
      "0-to-1",
      "recommendation",
      "data analytics",
    ],
    highlights: [
      "AI products: smart automation cut cost by 40%; dashboard adopted by management",
      "Core products: led recommendation system and supply chain finance modules",
      "Engineering: warehouse efficiency +60%, marketing GMV +25%",
    ],
    footnote: "Engineering thinking drives product decisions — technology that creates real business value",
    detailsTitle: "Profile",
    age: "Age",
    gender: "Gender",
    genderValue: "Male",
    location: "Location",
    education: "Education",
    major: "Major",
    english: "English",
  },
  skills: {
    title: "Skills",
    supplyChain: "Supply Chain",
    aiProduct: "AI Product",
    dataAnalysis: "Data Analysis",
    productTools: "Product Tools",
    techUnderstanding: "Tech Depth",
    english: "English",
  },
  experience: {
    title: "Experience",
  },
  contact: {
    title: "Contact",
    subtitle: "Open to conversations on product design, technology, and career opportunities.",
    phone: "Phone",
    email: "Email",
    location: "City",
  },
  profileTimeline: {
    title: "Profile & Timeline",
    sectionLabel: "Profile & Timeline",
    skillsLabel: "Skill Domains",
    uploadAvatar: "Click to change avatar",
    dialogRoleLabel: "Role",
    dialogPeriodLabel: "Period",
    dialogDescLabel: "About this role",
    dialogResponsibilitiesLabel: "Key Responsibilities",
    dialogLocationLabel: "Location",
  },
  workShowcase: {
    title: "Project Experience",
    sectionLabel: "Project Experience",
    productTag: "Product",
    engineeringTag: "Engineering",
    outcome: "Outcomes",
    tech: "Tech Stack",
    highlights: "Highlights",
  },
} as const;

export default en;
