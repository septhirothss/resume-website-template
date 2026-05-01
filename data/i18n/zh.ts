import { currentExperienceYears } from "../career";

const zh = {
  nav: {
    about: "关于我",
    skills: "专业技能",
    experience: "工作经历",
    contact: "联系方式",
    profileTimeline: "档案 & 经历",
    workShowcase: "项目经历",
  },
  theme: {
    light: "白天模式",
    dark: "黑夜模式",
  },
  hero: {
    roleLabel: `AI产品经理 · ${currentExperienceYears}年经验`,
    primaryCta: "更多信息",
    secondaryCta: "联系我",
  },
  about: {
    title: "关于我",
    summary:
      "兼具产品与技术的复合型背景，具备多年后端开发工程师经历后转型产品经理，擅长将技术能力与业务场景结合，能够在业务目标、用户价值与技术可行性之间高效平衡。",
    summary2:
      "担任高级产品经理，主导多个0到1核心模块的产品规划与落地，包括AI智能化功能、数据分析看板、智能推荐系统及供应链金融产品，获公司年度优秀员工称号。",
    summary3:
      "此前深耕后端开发，构建过物流仓储系统、营销系统和ELK数据平台，复合的技术背景让我能在需求定义阶段就识别实现成本与潜在风险，加速产品落地。",
    summaryHighlightWords: ["产品", "技术", "后端开发工程师", "AI", "0到1", "智能推荐", "数据分析"],
    highlights: [
      "AI产品：智能化功能降低业务成本40%，数据看板获管理层采纳",
      "核心产品：主导推荐系统、供应链金融等核心模块",
      "工程背景：仓储效率提升60%，营销额提升25%",
    ],
    footnote: "用工程思维驱动产品决策，让技术真正创造业务价值",
    detailsTitle: "核心信息",
    age: "年龄",
    gender: "性别",
    genderValue: "男",
    location: "现居地",
    education: "毕业院校",
    major: "专业",
    english: "英语",
  },
  skills: {
    title: "专业技能",
    supplyChain: "供应链领域",
    aiProduct: "AI产品能力",
    dataAnalysis: "数据分析",
    productTools: "产品工具",
    techUnderstanding: "技术理解力",
    english: "英语能力",
  },
  experience: {
    title: "工作经历",
  },
  contact: {
    title: "联系方式",
    subtitle: "欢迎交流产品设计、技术方向及职业发展机会。",
    phone: "电话",
    email: "邮箱",
    location: "城市",
  },
  profileTimeline: {
    title: "档案 & 经历",
    sectionLabel: "Profile & Timeline",
    skillsLabel: "技能领域",
    uploadAvatar: "点击更换头像",
    dialogRoleLabel: "职位",
    dialogPeriodLabel: "时间段",
    dialogDescLabel: "职位描述",
    dialogResponsibilitiesLabel: "主要职责",
    dialogLocationLabel: "工作地点",
  },
  workShowcase: {
    title: "项目经历",
    sectionLabel: "Project Experience",
    productTag: "产品项目",
    engineeringTag: "开发项目",
    outcome: "项目成果",
    tech: "技术栈",
    highlights: "技术亮点",
  },
} as const;

export default zh;
