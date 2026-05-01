import { currentExperienceYears } from "./career";

export type Language = "zh" | "en";

export type ProfileData = {
  name: string;
  title: string;
  tagline: string[];
  location: string;
  phone: string;
  email: string;
  education: string;
  major: string;
  english: string;
  status: string;
};

// TODO: Replace all fields below with your own information
export const profileData: Record<Language, ProfileData> = {
  zh: {
    name: "张明",
    title: `产品经理｜${currentExperienceYears}年经验｜技术+产品复合背景`,
    tagline: ["以产品思维定义价值，以工程能力加速落地", "深耕后端开发，主导产品规划"],
    location: "上海",
    phone: "+86 138 0000 0000",
    email: "your.email@example.com",
    education: "示例大学（全日制本科）",
    major: "计算机科学",
    english: "CET-6",
    status: "产品经理 · 机会探索中",
  },
  en: {
    name: "Ming Zhang",
    title: `Product Manager | ${currentExperienceYears}+ yrs | Tech + Product Hybrid`,
    tagline: ["Define value with product thinking, ship with engineering strength", "Backend engineering roots, product leadership focus"],
    location: "Shanghai, China",
    phone: "+86 138 0000 0000",
    email: "your.email@example.com",
    education: "Example University",
    major: "Computer Science",
    english: "CET-6",
    status: "Exploring Product Manager Opportunities",
  },
};
