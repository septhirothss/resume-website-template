import type { Language } from "./profile";

export type SkillsData = {
  supplyChain: string[];
  aiProduct: string[];
  dataAnalysis: string[];
  productTools: string[];
  techUnderstanding: string[];
  english: string[];
};

export const skillsData: Record<Language, SkillsData> = {
  zh: {
    supplyChain: [
      "塑化产业链全流程",
      "原料采购与交易撮合",
      "仓储物流管理",
      "仓单质押业务",
      "大宗商品期现套保",
    ],
    aiProduct: [
      "AI产品从0到1规划",
      "智能录单产品设计",
      "数据驾驶舱设计",
      "智能推荐算法需求",
      "AI功能落地推进",
    ],
    dataAnalysis: [
      "数据驱动产品决策",
      "ELK数据平台搭建",
      "数据可视化设计",
      "用户行为分析",
      "业务指标体系建设",
    ],
    productTools: [
      "墨刀原型设计",
      "需求调研与竞品分析",
      "PRD文档编写",
      "跨团队协作推进",
    ],
    techUnderstanding: [
      "Java / SpringBoot",
      "MySQL / Redis",
      "RocketMQ / 微服务",
      "RESTful API设计",
      "技术方案评审",
    ],
    english: [
      "CET-6",
      "英文技术文档阅读",
      "对接海外支付平台",
      "基础英文沟通",
    ],
  },
  en: {
    supplyChain: [
      "Plastics supply chain end-to-end",
      "Raw material procurement & trading",
      "Warehouse & logistics management",
      "Warehouse receipt pledge",
      "Commodity hedging strategies",
    ],
    aiProduct: [
      "AI product 0-to-1 planning",
      "Smart order entry design",
      "Data cockpit design",
      "Recommendation algorithm spec",
      "AI feature delivery",
    ],
    dataAnalysis: [
      "Data-driven product decisions",
      "ELK analytics platform",
      "Data visualization design",
      "User behavior analysis",
      "KPI framework building",
    ],
    productTools: [
      "Mockingbot prototyping",
      "User research & competitive analysis",
      "PRD documentation",
      "Cross-functional collaboration",
    ],
    techUnderstanding: [
      "Java / SpringBoot",
      "MySQL / Redis",
      "RocketMQ / Microservices",
      "RESTful API design",
      "Technical spec review",
    ],
    english: [
      "CET-6",
      "English technical docs",
      "Integrated PayPal & Stripe",
      "Basic English communication",
    ],
  },
};
