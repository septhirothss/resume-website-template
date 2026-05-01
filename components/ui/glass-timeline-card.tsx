"use client";

import type { ExperienceItem } from "@/data/experience";

interface GlassTimelineCardProps {
  item: ExperienceItem;
  onClick: () => void;
}

/**
 * GlassTimelineCard — 玻璃拟态时间轴卡片
 *
 * 视觉特征：
 * - 半透明背景 + backdrop-blur 玻璃效果
 * - 顶部渐变高亮线（模拟玻璃折射感）
 * - hover 轻微上移 + 阴影加深
 * - 点击触发详情模态框（onClick 回调由父组件处理）
 */
export function GlassTimelineCard({ item, onClick }: GlassTimelineCardProps) {
  return (
    <div
      onClick={onClick}
      className="relative overflow-hidden cursor-pointer rounded-[calc(var(--radius)+0.1rem)] border border-white/8 bg-card/40 backdrop-blur-md transition-[background-color,border-color,transform,box-shadow] duration-200 hover:bg-card/55 hover:border-white/14 hover:-translate-y-0.5 hover:shadow-[0_16px_48px_-18px_hsl(var(--foreground)/0.35)]"
    >
      {/* 顶部高亮线：模拟玻璃顶部的光泽 */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/18 to-transparent" />

      {/* 卡片内容区 */}
      <div className="relative p-5 md:p-6">
        <div className="flex flex-col gap-2.5 md:flex-row md:items-start md:justify-between">
          {/* 左侧：公司 + 职位 */}
          <div className="space-y-1.5">
            <h3 className="text-base font-semibold tracking-tight text-foreground leading-snug">
              {item.company}
            </h3>
            <p className="text-xs font-medium tracking-[0.1em] text-primary/85 uppercase">
              {item.role}
            </p>
            {/* 工作地点（若有） */}
            {item.location && (
              <p className="text-xs text-muted-foreground">{item.location}</p>
            )}
          </div>

          {/* 右侧：时间段 */}
          <p className="shrink-0 text-xs font-medium text-foreground/60 md:pt-0.5">
            {item.period}
          </p>
        </div>

        {/* 底部点击提示 */}
        <p className="mt-3 text-[10px] tracking-[0.14em] text-muted-foreground/60 uppercase">
          点击查看详情 ↗
        </p>
      </div>
    </div>
  );
}
