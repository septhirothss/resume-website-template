"use client";

import { useEffect, useMemo, useState } from "react";

import { cn } from "@/lib/utils";

type TextTypeProps = {
  texts: string[];
  typingSpeed?: number;
  pauseDuration?: number;
  showCursor?: boolean;
  cursorCharacter?: string;
  deletingSpeed?: number;
  variableSpeedEnabled?: boolean;
  variableSpeedMin?: number;
  variableSpeedMax?: number;
  cursorBlinkDuration?: number;
  className?: string;
};

export function TextType({
  texts,
  typingSpeed = 75,
  pauseDuration = 1500,
  showCursor = true,
  cursorCharacter = "|",
  deletingSpeed = 50,
  variableSpeedEnabled = false,
  variableSpeedMin = 60,
  variableSpeedMax = 120,
  cursorBlinkDuration = 0.5,
  className,
}: TextTypeProps) {
  const safeTexts = useMemo(() => (texts.length ? texts : [""]), [texts]);
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentText = safeTexts[textIndex] ?? "";
  const displayedText = currentText.slice(0, charIndex);

  useEffect(() => {
    const getTypingDelay = () => {
      if (!variableSpeedEnabled) {
        return typingSpeed;
      }

      const min = Math.min(variableSpeedMin, variableSpeedMax);
      const max = Math.max(variableSpeedMin, variableSpeedMax);
      return Math.floor(Math.random() * (max - min + 1)) + min;
    };

    let delay = isDeleting ? deletingSpeed : getTypingDelay();

    if (!isDeleting && charIndex === currentText.length) {
      delay = pauseDuration;
    }

    if (isDeleting && charIndex === 0) {
      delay = typingSpeed;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentText.length) {
          setCharIndex((value) => value + 1);
          return;
        }

        setIsDeleting(true);
        return;
      }

      if (charIndex > 0) {
        setCharIndex((value) => value - 1);
        return;
      }

      setIsDeleting(false);
      setTextIndex((value) => (value + 1) % safeTexts.length);
    }, delay);

    return () => {
      window.clearTimeout(timer);
    };
  }, [
    charIndex,
    currentText,
    deletingSpeed,
    isDeleting,
    pauseDuration,
    safeTexts.length,
    typingSpeed,
    variableSpeedEnabled,
    variableSpeedMax,
    variableSpeedMin,
  ]);

  return (
    <span className={cn("inline whitespace-normal text-xl [overflow-wrap:normal] [word-break:normal]", className)}>
      <span>{displayedText}</span>
      {showCursor ? (
        <span
          className="ml-1 inline-block animate-pulse"
          style={{ animationDuration: `${cursorBlinkDuration}s` }}
          aria-hidden="true"
        >
          {cursorCharacter}
        </span>
      ) : null}
    </span>
  );
}
