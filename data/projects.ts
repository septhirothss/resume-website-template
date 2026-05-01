import type { Language } from "./profile";

export type ProjectItem = {
  name: string;
  type: "product" | "engineering";
  summary: string;
  outcomes: string[];
  tech?: string[];
  highlights?: string[];
  color?: string; // 项目品牌色（hex），用于 Work Showcase 区域的动态阴影和边框高亮
  group: string;  // 所属公司分组 key
  groupLabel: string; // 分组展示名称
};

// TODO: Replace with your own projects
export const projectsData: Record<Language, ProjectItem[]> = {
  zh: [
    // ── 示例科技（产品项目）──────────────────────────────────────────
    {
      name: "AI智能自动化平台",
      type: "product",
      summary: "主导AI产品规划，设计AI快速处理功能，通过AI自动识别并处理业务数据；打造数据分析看板，为管理层提供实时业务数据与决策支持。",
      outcomes: [
        "业务处理时间与人力成本降低40%",
        "数据看板上线后获管理层采纳使用",
      ],
      color: "#8b5cf6",
      group: "exampleTech",
      groupLabel: "示例科技有限公司 · 高级产品经理 · 2022.01 — 至今",
    },
    {
      name: "智能推荐与匹配系统",
      type: "product",
      summary: "基于用户行为与业务数据，设计智能推荐算法，实现精准匹配与个性化推送；提供最优决策建议，助力业务效率提升。",
      outcomes: [
        "主动推荐提升用户转化率20%",
        "智能匹配缩短业务处理周期30%",
      ],
      highlights: [
        "实时数据驱动的推荐引擎",
        "多维度用户画像分析",
        "A/B测试驱动持续优化",
      ],
      color: "#f59e0b",
      group: "exampleTech",
      groupLabel: "示例科技有限公司 · 高级产品经理 · 2022.01 — 至今",
    },
    {
      name: "供应链金融产品",
      type: "product",
      summary: "负责供应链金融相关产品设计，打通仓储与金融服务链路，为企业提供供应链金融解决方案，降低资金占用成本。",
      outcomes: [
        "打通仓储与金融服务链路",
        "为企业提供完整供应链金融解决方案",
      ],
      color: "#06b6d4",
      group: "exampleTech",
      groupLabel: "示例科技有限公司 · 高级产品经理 · 2022.01 — 至今",
    },
    {
      name: "用户增长与社区产品",
      type: "product",
      summary: "针对平台留存时长低、工具属性强的问题，独立从0到1完成调研、设计并推动落地，实现内容获取与用户交流的闭环。",
      outcomes: [
        "平台整体留存时长提升约30%",
        "沉淀200+篇高价值行业内容",
        "社区活跃用户数增长50%",
      ],
      color: "#10b981",
      group: "exampleTech",
      groupLabel: "示例科技有限公司 · 高级产品经理 · 2022.01 — 至今",
    },

    // ── 全球电商平台（开发项目）──────────────────────────────────────────
    {
      name: "物流与仓储管理系统",
      type: "engineering",
      summary: "对接物流系统，实现物流数据自动抓取并接入公司现有系统；开发快速扫码枪入库系统，扫码自动完成入库并提供货架入库指引，实现仓储商品快速搜索定位。",
      outcomes: [
        "整体仓储作业效率提升约60%",
        "大幅降低人工劳动成本",
      ],
      tech: ["SpringBoot", "MySQL", "RESTful API", "条码扫描系统"],
      highlights: [
        "打通物流数据链路",
        "扫码自动入库并提供货位引导",
        "仓储商品快速搜索定位",
      ],
      color: "#3b82f6",
      group: "globalEcom",
      groupLabel: "全球电商平台 · 中级后端工程师 · 2019.03 — 2021.12",
    },
    {
      name: "营销系统 & 数据分析平台",
      type: "engineering",
      summary: "从0到1完成营销系统架构设计与开发，支持多地区、多币种的优惠券与活动玩法；引入ELK数据分析平台，统一日志规范，支撑爆款商品预测与库存预警自动化。",
      outcomes: [
        "累计完成100+场营销活动，推动营销额提升约25%",
        "Bug平均定位修复时间效率提升70%",
        "成功实现热门商品IP预测与库存预警",
        "获公司2020年度优秀员工称号",
      ],
      tech: ["SpringBoot", "MySQL", "RocketMQ", "Redis", "ELK"],
      highlights: [
        "工厂模式抽象多种优惠方式，扩展效率显著提升",
        "秒杀场景支持5k+ QPS",
        "基于用户搜索数据实现爆款预测与库存预警",
      ],
      color: "#ef4444",
      group: "globalEcom",
      groupLabel: "全球电商平台 · 中级后端工程师 · 2019.03 — 2021.12",
    },
  ],
  en: [
    // ── Example Tech (Product) ────────────────────────────────────────
    {
      name: "AI Intelligent Automation Platform",
      type: "product",
      summary: "Led AI product planning and designed smart automation features using AI to automatically process business data. Built a data analytics dashboard providing real-time business insights and decision support for management.",
      outcomes: [
        "40% reduction in processing time and labor cost",
        "Dashboard adopted by management after launch",
      ],
      color: "#8b5cf6",
      group: "exampleTech",
      groupLabel: "Example Technology · Senior Product Manager · Jan 2022 — Present",
    },
    {
      name: "Smart Recommendation & Matching System",
      type: "product",
      summary: "Designed intelligent recommendation features based on user behavior and business data — enabling precise matching and personalized delivery. Provided optimal decision suggestions to improve business efficiency.",
      outcomes: [
        "Proactive recommendations improved conversion rate by 20%",
        "Smart matching reduced business processing cycle by 30%",
      ],
      highlights: [
        "Real-time data-driven recommendation engine",
        "Multi-dimensional user profile analysis",
        "A/B testing for continuous optimization",
      ],
      color: "#f59e0b",
      group: "exampleTech",
      groupLabel: "Example Technology · Senior Product Manager · Jan 2022 — Present",
    },
    {
      name: "Supply Chain Finance Product",
      type: "product",
      summary: "Designed supply chain finance product, connecting storage and financial services to provide enterprise supply chain finance solutions and reduce capital lock-up costs.",
      outcomes: [
        "Connected warehouse and financial service workflows",
        "Delivered complete supply chain finance solutions for enterprise clients",
      ],
      color: "#06b6d4",
      group: "exampleTech",
      groupLabel: "Example Technology · Senior Product Manager · Jan 2022 — Present",
    },
    {
      name: "User Growth & Community Product",
      type: "product",
      summary: "Identified low retention and high tool-only usage as key problems. Led 0-to-1 research, design, and delivery, creating a closed loop of content consumption and community engagement.",
      outcomes: [
        "~30% increase in platform retention duration",
        "Built 200+ high-value industry content pieces",
        "Community active users grew by 50%",
      ],
      color: "#10b981",
      group: "exampleTech",
      groupLabel: "Example Technology · Senior Product Manager · Jan 2022 — Present",
    },

    // ── Global E-Commerce (Engineering) ────────────────────────────────────────
    {
      name: "Logistics & Warehouse Management System",
      type: "engineering",
      summary: "Integrated logistics systems for automated data ingestion. Built a barcode scanner-based inbound system with auto-shelf assignment, and enabled fast inventory search and location tracking.",
      outcomes: [
        "~60% improvement in overall warehouse operation efficiency",
        "Significantly reduced manual labor costs",
      ],
      tech: ["SpringBoot", "MySQL", "RESTful API", "Barcode Scanning"],
      highlights: [
        "Connected logistics data pipelines",
        "Barcode scan auto-inbound with shelf location guidance",
        "Fast inventory item search and positioning",
      ],
      color: "#3b82f6",
      group: "globalEcom",
      groupLabel: "Global E-Commerce Platform · Backend Engineer · Mar 2019 — Dec 2021",
    },
    {
      name: "Marketing System & Analytics Platform",
      type: "engineering",
      summary: "Built marketing system from 0 to 1 supporting multi-region, multi-currency campaigns. Introduced ELK analytics platform to unify logging and enable automated hot-item prediction and inventory alerting.",
      outcomes: [
        "Powered 100+ campaigns with ~25% marketing GMV growth",
        "Bug fix efficiency improved by 70%",
        "Successful trending product prediction and inventory alerts",
        "Received 2020 Outstanding Employee award",
      ],
      tech: ["SpringBoot", "MySQL", "RocketMQ", "Redis", "ELK"],
      highlights: [
        "Factory pattern for extensible promotion rule engine",
        "5k+ QPS flash-sale support",
        "User search data used for trending product prediction and alerts",
      ],
      color: "#ef4444",
      group: "globalEcom",
      groupLabel: "Global E-Commerce Platform · Backend Engineer · Mar 2019 — Dec 2021",
    },
  ],
};
