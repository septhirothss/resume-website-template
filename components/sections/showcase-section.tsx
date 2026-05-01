"use client";

import { Badge } from "@/components/ui/badge";
import { TiltCard } from "@/components/ui/tilt-card";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { projectsData, type ProjectItem } from "@/data/projects";
import { useLanguage } from "@/lib/i18n";

// ─── 主区域组件 ────────────────────────────────────────────────────────────────

export function ShowcaseSection() {
  const { language, t } = useLanguage();
  const projects = projectsData[language];

  // 按 group 聚合，保持原始顺序
  const groups: { key: string; label: string; items: ProjectItem[] }[] = [];
  const seen = new Set<string>();
  for (const p of projects) {
    if (!seen.has(p.group)) {
      seen.add(p.group);
      groups.push({ key: p.group, label: p.groupLabel, items: [] });
    }
    groups.find((g) => g.key === p.group)!.items.push(p);
  }

  return (
    <section id="work-showcase" className="scroll-mt-[30px] py-10 md:py-14">
      <div className="container space-y-10">

        {/* 区域标题 */}
        <div>
          <p className="mb-1.5 text-xs tracking-[0.22em] text-primary uppercase">
            {t.workShowcase.sectionLabel}
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-primary md:text-3xl">
            {t.workShowcase.title}
          </h2>
        </div>

        {/* 分公司分组渲染 */}
        {groups.map((group) => (
          <div key={group.key} className="space-y-4">
            {/* 公司标题行 */}
            <div className="flex items-center gap-3">
              <span className="shrink-0 text-sm font-medium tracking-wide text-primary">
                {group.label}
              </span>
              <div className="h-px flex-1 bg-border/40" />
            </div>

            {/* 项目网格 */}
            <div className="grid gap-5 md:grid-cols-2">
              {group.items.map((project) => (
                <ShowcaseProjectCard
                  key={project.name}
                  project={project}
                  productTag={t.workShowcase.productTag}
                  engineeringTag={t.workShowcase.engineeringTag}
                  outcomeLabel={t.workShowcase.outcome}
                  techLabel={t.workShowcase.tech}
                  highlightsLabel={t.workShowcase.highlights}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── 单个项目卡片 ──────────────────────────────────────────────────────────────

function ShowcaseProjectCard({
  project,
  productTag,
  engineeringTag,
  outcomeLabel,
  techLabel,
  highlightsLabel,
}: {
  project: ProjectItem;
  productTag: string;
  engineeringTag: string;
  outcomeLabel: string;
  techLabel: string;
  highlightsLabel: string;
}) {
  const brandColor = project.color ?? "hsl(var(--primary))";

  return (
    <TiltCard className="flex h-full flex-col">
      <SpotlightCard color={brandColor} className="flex h-full flex-col">
        <div
          style={{ "--project-color": brandColor } as React.CSSProperties}
          className="group flex h-full flex-col rounded-[inherit] border border-border/65 bg-card/50 p-6 space-y-5 transition-[box-shadow] duration-300 hover:shadow-[0_24px_60px_-20px_var(--project-color)]"
        >
          {/* 头部：类型标签 + 品牌色标识圆点 */}
          <div className="flex items-center justify-between">
            <Badge variant={project.type === "product" ? "default" : "secondary"}>
              {project.type === "product" ? productTag : engineeringTag}
            </Badge>
            <span
              className="size-2.5 rounded-full opacity-75"
              style={{ backgroundColor: brandColor }}
            />
          </div>

          {/* 项目名称 */}
          <h3 className="text-xl font-semibold leading-snug tracking-tight text-foreground">
            {project.name}
          </h3>

          {/* 项目概述 */}
          <p className="text-sm leading-7 text-foreground/78">{project.summary}</p>

          {/* 业务结果 */}
          <OutcomeList
            label={outcomeLabel}
            items={project.outcomes}
            brandColor={brandColor}
          />

          {/* 技术栈（可选） */}
          {project.tech && (
            <TechBadges label={techLabel} items={project.tech} />
          )}

          {/* 技术亮点（可选） */}
          {project.highlights && (
            <HighlightList label={highlightsLabel} items={project.highlights} />
          )}
        </div>
      </SpotlightCard>
    </TiltCard>
  );
}

// ─── 卡片内子组件 ──────────────────────────────────────────────────────────────

function OutcomeList({
  label,
  items,
  brandColor,
}: {
  label: string;
  items: string[];
  brandColor: string;
}) {
  const borderColor = brandColor.startsWith("#")
    ? `${brandColor}80`
    : "hsl(var(--border))";

  return (
    <div className="space-y-2">
      <p className="text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
        {label}
      </p>
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="border-l-2 pl-3 text-sm text-foreground/82"
            style={{ borderColor }}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function TechBadges({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="space-y-2">
      <p className="text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
        {label}
      </p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge key={item} variant="outline" className="bg-background/35">
            {item}
          </Badge>
        ))}
      </div>
    </div>
  );
}

function HighlightList({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="space-y-2">
      <p className="text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
        {label}
      </p>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="border-l border-border/60 pl-3 text-sm text-foreground/74">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
