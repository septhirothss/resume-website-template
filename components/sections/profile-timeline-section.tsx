"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Palette } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AvatarUpload } from "@/components/ui/avatar-upload";
import { GlassTimelineCard } from "@/components/ui/glass-timeline-card";
import { experienceData, type ExperienceItem } from "@/data/experience";
import { useLanguage } from "@/lib/i18n";

// ─── 主区域组件 ────────────────────────────────────────────────────────────────

/**
 * highlightText — 关键词高亮渲染
 * 与 AboutSection 使用完全相同的样式，保持两处视觉一致性
 */
function highlightText(text: string, words: readonly string[]) {
  if (!words.length) return text;

  const escapedWords = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp(`(${escapedWords.join("|")})`, "g");

  return text.split(pattern).map((part, index) => {
    if (!words.includes(part)) return part;
    return (
      <span
        key={`${part}-${index}`}
        className="font-semibold whitespace-nowrap text-primary underline decoration-primary/45 decoration-[0.08em] underline-offset-[0.22em]"
      >
        {part}
      </span>
    );
  });
}

/**
 * ProfileTimelineSection — 档案 & 经历区域
 *
 * 布局：双栏
 * - 左侧（lg 以上 sticky）：头像 + 简介 + 技能标签
 * - 右侧（可滚动）：玻璃拟态时间轴，卡片入场动画 + 点击弹出详情模态框
 */
export function ProfileTimelineSection() {
  const { language, t } = useLanguage();
  const experiences = experienceData[language];

  // 控制详情模态框：null = 关闭；有值 = 展示对应条目
  const [selectedItem, setSelectedItem] = useState<ExperienceItem | null>(null);

  // 六大技能类目 key，顺序与 SkillsSection 保持一致
  const skillKeys = ["supplyChain", "aiProduct", "dataAnalysis", "productTools", "techUnderstanding", "english"] as const;

  return (
    <section id="profile-timeline" className="scroll-mt-[30px] py-10 md:py-14">
      <div className="container">
        <div className="lg:grid lg:grid-cols-[360px_1fr] xl:grid-cols-[380px_1fr] lg:gap-10 xl:gap-14">

          {/* ── 左侧 Sticky 个人档案 ─────────────────────────────────────────── */}
          <aside className="lg:sticky lg:top-[5.5rem] lg:self-start space-y-6 mb-10 lg:mb-0">

            {/* 头像：彩色展示，点击可更换预览 */}
            <AvatarUpload uploadLabel={t.profileTimeline.uploadAvatar} />

            {/* 简介文本：复用 about 三段内容，带主题色关键词高亮 */}
            <div className="space-y-3 text-sm leading-7 text-foreground/80">
              <p>{highlightText(t.about.summary, t.about.summaryHighlightWords)}</p>
              <p>{highlightText(t.about.summary2, t.about.summaryHighlightWords)}</p>
              <p>{highlightText(t.about.summary3, t.about.summaryHighlightWords)}</p>
            </div>

            {/* 技能标签区：Palette 图标 + 五个技能大类名称 */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
                <Palette className="size-3.5 text-primary shrink-0" />
                <span>{t.profileTimeline.skillsLabel}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {skillKeys.map((key) => (
                  <span
                    key={key}
                    className="rounded-full border border-border/55 bg-background/40 px-3 py-1 text-[11px] tracking-[0.06em] text-foreground/70"
                  >
                    {t.skills[key]}
                  </span>
                ))}
              </div>
            </div>
          </aside>

          {/* ── 右侧时间轴 ───────────────────────────────────────────────────── */}
          <div>
            {/* 区域标题（仅大屏显示，小屏由 sticky 左侧顶部代替） */}
            <div className="mb-6">
              <p className="mb-1.5 text-xs tracking-[0.22em] text-primary uppercase">
                {t.profileTimeline.sectionLabel}
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-primary md:text-3xl">
                {t.profileTimeline.title}
              </h2>
            </div>

            {/* 垂直时间轴线 + 卡片列表 */}
            <div className="relative space-y-4 before:absolute before:top-3 before:bottom-3 before:left-[10px] before:w-px before:bg-border/50 md:space-y-5">
              {experiences.map((item, index) => (
                <TimelineItem
                  key={`${item.company}-${item.period}`}
                  item={item}
                  index={index}
                  onClick={() => setSelectedItem(item)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── 详情模态框 ─────────────────────────────────────────────────────── */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="border-border/65 bg-card/92 backdrop-blur-2xl max-w-lg">
          <DialogHeader>
            <p className="text-xs tracking-[0.2em] text-primary uppercase">
              {t.profileTimeline.sectionLabel}
            </p>
            <DialogTitle className="text-xl text-foreground leading-snug">
              {selectedItem?.company}
            </DialogTitle>
          </DialogHeader>

          {/* 模态框内容体：仅在有选中项时渲染 */}
          {selectedItem && (
            <ExperienceDialogBody item={selectedItem} t={t.profileTimeline} />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

// ─── 时间轴条目：带 framer-motion 入场动画 ────────────────────────────────────

/**
 * TimelineItem — 单个时间轴条目
 *
 * 动画：useInView + motion.div
 * - once: true → 入屏后保持可见，不回退
 * - delay: index * 0.1 → 各条目错开进场，形成瀑布感
 */
function TimelineItem({
  item,
  index,
  onClick,
}: {
  item: ExperienceItem;
  index: number;
  onClick: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <motion.div
      ref={ref}
      className="ml-7 relative"
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.52,
        delay: index * 0.1,
        ease: [0.23, 1, 0.32, 1], // cubic-bezier 自然减速曲线
      }}
    >
      {/* 时间轴圆点：绝对定位至时间轴线上 */}
      <span className="absolute top-[1.9rem] -left-[35px] block size-[9px] rounded-full border border-primary/35 bg-primary/75 shadow-[0_0_0_6px_hsl(var(--background))]" />

      <GlassTimelineCard item={item} onClick={onClick} />
    </motion.div>
  );
}

// ─── 模态框内容体 ─────────────────────────────────────────────────────────────

/**
 * ExperienceDialogBody — 经历详情模态框内容区
 *
 * 展示：职位 + 时间段 + 工作地点 + 职位描述 + 主要职责列表
 */
function ExperienceDialogBody({
  item,
  t,
}: {
  item: ExperienceItem;
  t: {
    dialogRoleLabel: string;
    dialogPeriodLabel: string;
    dialogDescLabel: string;
    dialogResponsibilitiesLabel: string;
    dialogLocationLabel: string;
  };
}) {
  return (
    <div className="space-y-4 px-1 pb-2">
      {/* 职位 + 时间段 行 */}
      <div className="flex items-start justify-between gap-4">
        <span className="text-sm font-medium text-primary">{item.role}</span>
        <span className="shrink-0 text-xs text-muted-foreground pt-0.5">{item.period}</span>
      </div>

      <div className="h-px bg-border/50" />

      {/* 工作地点 */}
      {item.location && (
        <InfoRow label={t.dialogLocationLabel} value={item.location} />
      )}

      {/* 职位描述 */}
      {item.description && (
        <div className="space-y-1.5">
          <p className="text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
            {t.dialogDescLabel}
          </p>
          <p className="text-sm leading-7 text-foreground/82">{item.description}</p>
        </div>
      )}

      {/* 主要职责列表 */}
      {item.responsibilities && item.responsibilities.length > 0 && (
        <div className="space-y-2">
          <p className="text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
            {t.dialogResponsibilitiesLabel}
          </p>
          <ul className="space-y-2">
            {item.responsibilities.map((r) => (
              <li key={r} className="flex gap-2.5 text-sm text-foreground/80">
                {/* 品牌色小圆点替代列表符号 */}
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/70" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// ─── 辅助组件 ─────────────────────────────────────────────────────────────────

/** 简单的 label / value 行，用于模态框中展示单项信息 */
function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[11px] font-medium tracking-[0.14em] text-muted-foreground uppercase w-[5rem] shrink-0">
        {label}
      </span>
      <span className="text-sm text-foreground/85">{value}</span>
    </div>
  );
}
