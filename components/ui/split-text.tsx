"use client";

import { motion } from "motion/react";

import { cn } from "@/lib/utils";

type SplitTextProps = {
  text: string;
  className?: string;
  splitType?: "chars" | "words";
  delay?: number;
  delayChildren?: number;
  duration?: number;
};

export function SplitText({
  text,
  className,
  splitType = "chars",
  delay = 0,
  delayChildren = 0.03,
  duration = 0.6,
}: SplitTextProps) {
  const segments = splitType === "words" ? text.split(" ") : Array.from(text);

  return (
    <span className={cn("inline-block", className)} aria-label={text}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        className="inline-block"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              delayChildren: delay,
              staggerChildren: delayChildren,
            },
          },
        }}
      >
        {segments.map((segment, index) => (
          <motion.span
            key={`${segment}-${index}`}
            className="inline-block will-change-transform"
            variants={{
              hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
              visible: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: {
                  type: "spring",
                  stiffness: 260,
                  damping: 22,
                  duration,
                },
              },
            }}
          >
            {splitType === "words"
              ? `${segment}${index === segments.length - 1 ? "" : " "}`
              : segment === " "
                ? "\u00A0"
                : segment}
          </motion.span>
        ))}
      </motion.span>
    </span>
  );
}
