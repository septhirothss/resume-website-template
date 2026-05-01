"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** 最大倾斜角度（度），默认 8 */
  maxTilt?: number;
}

/**
 * TiltCard — 3D 视差倾斜包裹容器
 *
 * 原理：
 * - 监听 onMouseMove，计算鼠标相对卡片中心的归一化偏移 [-1, 1]
 * - 将偏移量映射到 rotateX / rotateY（上下控制 X 轴，左右控制 Y 轴）
 * - 配合 CSS perspective + transform-style:preserve-3d 产生 3D 透视效果
 * - onMouseLeave 时平滑复位
 *
 * 注意：触屏设备（hover: none）不触发 mousemove，效果自动禁用，无需额外处理
 */
export function TiltCard({ children, className, maxTilt = 8 }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();

    // 归一化坐标：鼠标相对卡片中心，范围 [-1, 1]
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    // rotateX 由 y 偏移控制（鼠标偏上 → 卡片顶部向后倾）
    // rotateY 由 x 偏移控制（鼠标偏右 → 卡片右侧向前倾）
    card.style.transform = [
      "perspective(800px)",
      `rotateX(${(-y * maxTilt).toFixed(2)}deg)`,
      `rotateY(${(x * maxTilt).toFixed(2)}deg)`,
      "scale3d(1.02, 1.02, 1.02)",
    ].join(" ");
  }

  function handleMouseLeave() {
    const card = cardRef.current;
    if (!card) return;
    // 复位到初始状态
    card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      // transform-gpu: 触发 GPU 合成层，减少主线程开销
      // [transform-style:preserve-3d]: Tailwind 任意值，启用 3D 子层叠
      className={`transform-gpu transition-transform duration-200 ease-out [transform-style:preserve-3d] ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
