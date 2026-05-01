"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** 项目品牌色（hex），默认使用主题主色 */
  color?: string;
}

/**
 * SpotlightCard — 聚光灯边框卡片容器
 *
 * 原理：
 * - 维护鼠标在卡片内的位置 state（x, y, active）
 * - 用两个绝对定位的伪层实现效果：
 *   1. 光晕填充层：以鼠标为圆心的 radial-gradient，颜色为品牌色（低透明度），
 *      让卡片内部在鼠标附近产生微弱发光感
 *   2. 内边框光晕层：box-shadow inset 配合品牌色，模拟边框高亮
 * - hover 离开时 opacity → 0，平滑消退
 */
export function SpotlightCard({ children, className, color }: SpotlightCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, active: false });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  }

  function handleMouseLeave() {
    setMousePos((prev) => ({ ...prev, active: false }));
  }

  // 品牌色默认回退到主题 primary（CSS 变量）
  const brandColor = color ?? "hsl(var(--primary))";

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden rounded-[calc(var(--radius)+0.1rem)] ${className ?? ""}`}
    >
      {/* 聚光灯光晕填充层：以鼠标位置为圆心向外扩散 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          opacity: mousePos.active ? 1 : 0,
          transition: "opacity 300ms ease",
          background: `radial-gradient(280px circle at ${mousePos.x}px ${mousePos.y}px, ${brandColor}20, transparent 70%)`,
        }}
      />

      {/* 内边框光晕层：品牌色细描边 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          opacity: mousePos.active ? 1 : 0,
          transition: "opacity 300ms ease",
          boxShadow: `inset 0 0 0 1px ${brandColor}55`,
        }}
      />

      {/* 实际内容，相对定位确保层叠在光晕之上 */}
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
}
