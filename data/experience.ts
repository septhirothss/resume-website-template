import type { Language } from "./profile";

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  description?: string;         // 职位概述，用于模态框详情展示
  responsibilities?: string[];  // 主要职责列表，用于模态框详情展示
  location?: string;            // 工作地点
};

// TODO: Replace with your own work experience
export const experienceData: Record<Language, ExperienceItem[]> = {
  zh: [
    {
      company: "示例科技有限公司",
      role: "高级产品经理",
      period: "2022.01 - 至今",
      description: "负责核心业务平台的产品规划与迭代，推动AI能力与业务场景结合，主导多个0到1产品的落地。",
      responsibilities: [
        "主导AI智能化功能规划，推动业务流程自动化，效率提升40%",
        "打造数据分析产品，为决策层提供实时业务洞察",
        "设计智能推荐系统，提升用户转化率20%",
        "负责供应链金融产品设计，打通核心业务链路",
        "独立完成用户增长模块0到1落地，留存时长提升约30%",
      ],
      location: "上海",
    },
    {
      company: "全球电商平台（某头部互联网公司）",
      role: "中级后端开发工程师",
      period: "2019.03 - 2021.12",
      description: "负责电商平台营销系统与物流仓储系统的核心开发，支撑千万级用户的业务场景。",
      responsibilities: [
        "开发物流与仓储管理系统，仓储作业效率提升约60%",
        "从0到1完成营销系统架构设计，支持多地区、多币种优惠活动",
        "工厂模式抽象营销规则，支撑100+场活动，营销额提升约25%",
        "引入ELK数据分析平台，实现业务监控与异常预警自动化",
        "获公司2020年度优秀员工称号",
      ],
      location: "北京",
    },
    {
      company: "某金融机构",
      role: "初级后端开发工程师",
      period: "2018.07 - 2019.02",
      description: "参与后端系统建设，负责统一日志规范与分析能力建设。",
      responsibilities: [
        "参与后端系统开发，统一多项目日志规范",
        "支撑日志搜索分析、库存预警等核心场景",
      ],
      location: "广州",
    },
    {
      company: "示例大学（全日制本科）",
      role: "计算机科学 / 学生会干部 / 优秀毕业生",
      period: "2014.09 - 2018.06",
      description: "在校期间担任学生会干部，参与多项校内外技术竞赛，培养了较强的沟通和组织能力。",
      responsibilities: [
        "GPA 3.7/4.0，专业排名前10%",
        "优秀毕业生",
        "参与ACM算法竞赛，获区域赛银奖",
      ],
      location: "北京",
    },
  ],
  en: [
    {
      company: "Example Technology Co., Ltd.",
      role: "Senior Product Manager",
      period: "Jan 2022 - Present",
      description: "Led core platform product planning and iteration, driving AI integration with business scenarios and delivering multiple 0-to-1 products.",
      responsibilities: [
        "Led AI feature planning, driving process automation and 40% efficiency gains",
        "Built data analytics product providing real-time business insights for leadership",
        "Designed intelligent recommendation system, increasing conversion rate by 20%",
        "Designed supply chain finance product, connecting core business workflows",
        "Delivered user growth module 0-to-1, improving retention by ~30%",
      ],
      location: "Shanghai",
    },
    {
      company: "Global E-Commerce Platform (Leading Internet Company)",
      role: "Mid-level Backend Engineer",
      period: "Mar 2019 - Dec 2021",
      description: "Built core marketing and logistics/warehouse systems for an e-commerce platform serving tens of millions of users.",
      responsibilities: [
        "Built logistics & warehouse management system, improving warehouse efficiency by ~60%",
        "Designed marketing system architecture from 0 to 1, supporting multi-region, multi-currency campaigns",
        "Factory pattern for rule engine enabled 100+ campaigns and ~25% GMV growth",
        "Deployed ELK analytics platform for business monitoring and automated alerting",
        "Received 2020 Outstanding Employee award",
      ],
      location: "Beijing",
    },
    {
      company: "Financial Institution",
      role: "Junior Backend Engineer",
      period: "Jul 2018 - Feb 2019",
      description: "Participated in backend system development and standardized log analytics capabilities.",
      responsibilities: [
        "Participated in backend development and standardized multi-project logging",
        "Enabled search analytics and inventory alerting for core business scenarios",
      ],
      location: "Guangzhou",
    },
    {
      company: "Example University",
      role: "Computer Science / Student Union / Outstanding Graduate",
      period: "Sep 2014 - Jun 2018",
      description: "Served as a student union officer, participated in technical competitions, and developed strong communication and leadership skills.",
      responsibilities: [
        "GPA 3.7/4.0, top 10% in major",
        "Outstanding Graduate",
        "Participated in ACM competition, regional silver award",
      ],
      location: "Beijing",
    },
  ],
};
