# 简历网站模板

简体中文 | [English](README.md)

基于 **Next.js**、**TypeScript**、**Tailwind CSS** 和 **shadcn/ui** 构建的双语（中文 / 英文）个人简历网站模板。

功能特性：深色/浅色主题切换、语言切换、动效 Hero 文字、项目展示卡片、档案时间轴、响应式布局。

## 预览

![简历网站模板预览](preview.gif)

## 技术栈

| 层级 | 技术 |
|---|---|
| 框架 | Next.js 15（App Router） |
| 语言 | TypeScript（严格模式） |
| 样式 | Tailwind CSS + CSS 变量 |
| UI 组件 | shadcn/ui |
| 动效 | Framer Motion |

## 快速开始

```bash
# 1. 克隆仓库
git clone https://github.com/septhirothss/resume-website-template.git
cd resume-website-template

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000)。

## Fork 后的个性化配置

Fork 之后，修改以下文件替换为你自己的信息：

### 个人信息
| 文件 | 需要修改的内容 |
|---|---|
| `data/profile.ts` | 姓名、电话、邮箱、所在城市、学校、专业 |
| `data/career.ts` | `BIRTH_YEAR`（出生年份）、`FIRST_WORK_YEAR`（参加工作年份） |
| `app/layout.tsx` | 页面 `<title>` 和 `description` 元信息 |

### 简历内容
| 文件 | 需要修改的内容 |
|---|---|
| `data/experience.ts` | 工作经历与教育经历 |
| `data/projects.ts` | 项目展示内容 |
| `data/skills.ts` | 技能分类与熟练程度 |

### 文案
| 文件 | 需要修改的内容 |
|---|---|
| `data/i18n/zh.ts` | 中文界面文案及关于我段落 |
| `data/i18n/en.ts` | 英文界面文案及关于我段落 |

### 头像
将 `data/avatar-placeholder.svg` 替换为你自己的照片（`.jpg` 或 `.png`），并更新 `components/ui/avatar-upload.tsx` 中的引用路径：

```ts
// components/ui/avatar-upload.tsx
import defaultAvatar from "@/data/your-photo.jpg";
```

## 构建与部署

```bash
# 生产构建（静态导出）
npm run build

# 本地预览生产输出
npm run start
```

项目已预配置为**静态导出**（`next.config.js` 中的 `output: "export"`），`out/` 目录可直接部署到 GitHub Pages、Vercel、Netlify 或任意静态托管服务。

### 部署到 Vercel（推荐）

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. 将你的 Fork 推送到 GitHub。
2. 在 Vercel 中导入该仓库。
3. 无需额外配置，Vercel 会自动识别 Next.js。

### 部署到 GitHub Pages

1. 如有需要，在 `next.config.js` 中设置 `basePath` 为你的仓库名。
2. 运行 `npm run build`，将 `out/` 目录推送到 `gh-pages` 分支，或使用 [peaceiris/actions-gh-pages](https://github.com/peaceiris/actions-gh-pages) GitHub Action 自动化部署。

## 开源协议

MIT — 自由使用与二次修改。
