"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import defaultAvatar from "@/data/avatar-placeholder.svg";

interface AvatarUploadProps {
  alt?: string;
  uploadLabel?: string;
}

/**
 * AvatarUpload — 头像展示 + 点击上传预览组件
 *
 * 功能：
 * - 默认展示 avatar-placeholder.svg 占位头像（替换为你自己的图片）
 * - Hover 时底部出现「更换头像」提示条
 * - 点击触发本地文件选择，选中后用 FileReader 生成预览（仅本地预览，无需上传接口）
 */
export function AvatarUpload({
  alt = "Profile Avatar",
  uploadLabel = "点击更换头像",
}: AvatarUploadProps) {
  // 用户选择文件后，用 FileReader 生成的本地预览 DataURL
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPreviewUrl(reader.result as string);
    reader.readAsDataURL(file);
  }

  return (
    <div
      className="group relative w-full aspect-square cursor-pointer overflow-hidden rounded-2xl border border-border/55 bg-card/40"
      onClick={() => inputRef.current?.click()}
    >
      {/* 头像图片：彩色展示，hover 轻微放大 */}
      <Image
        src={previewUrl ?? defaultAvatar}
        alt={alt}
        fill
        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        priority
      />

      {/* 上传提示层：hover 时从底部滑入 */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-center pb-3 opacity-0 translate-y-2 transition-[opacity,transform] duration-300 group-hover:opacity-100 group-hover:translate-y-0">
        <span className="rounded-full bg-background/72 backdrop-blur-sm px-3 py-1 text-[11px] tracking-[0.12em] text-foreground/80 uppercase">
          {uploadLabel}
        </span>
      </div>

      {/* 隐藏的文件输入框，由外层 div 点击触发 */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
        // 阻止冒泡，防止父 div 的 onClick 被再次触发
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}
