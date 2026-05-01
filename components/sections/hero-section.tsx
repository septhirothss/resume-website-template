"use client";

import { useState } from "react";
import FloatingLines from "@/components/ui/floating-lines";
import { SplitText } from "@/components/ui/split-text";
import { TextType } from "@/components/ui/text-type";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { profileData } from "@/data/profile";
import { useLanguage } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

export function HeroSection() {
  const { language, t } = useLanguage();
  const { theme } = useTheme();
  const profile = profileData[language];
  const [hovered, setHovered] = useState(false);

  return (
    <section id="top" className="scroll-mt-[15px] relative overflow-hidden flex items-center min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-4.5rem)] py-14 md:py-20">
      <div className="absolute inset-0 z-0 opacity-70">
        <FloatingLines
          enabledWaves={["middle"]}
          lineCount={4}
          lineDistance={2.9}
          bendRadius={12}
          bendStrength={0.25}
          interactive={false}
          parallax={true}
          linesGradient={theme === "light" ? ["#f0a030", "#e8732a", "#d94f1e"] : ["#f5922a", "#e8732a", "#d94f1e"]}
          mixBlendMode={theme === "light" ? "multiply" : "screen"}
          lineOpacity={theme === "light" ? 0.55 : 1.0}
        />
      </div>
      <div className="container relative z-10 -mt-20 -mb-10">
        <div className="max-w-5xl rounded-[2rem] border border-border/60 bg-card/38 px-6 py-8 shadow-[0_28px_80px_-44px_hsl(var(--foreground)/0.4)] backdrop-blur-xl md:px-10 md:py-12">
          <Badge
            variant="outline"
            className="mb-6 inline-flex max-w-full items-center gap-2 border-emerald-500/25 bg-emerald-500/8 px-3 py-1 text-[10px] font-medium tracking-[0.16em] text-emerald-300 uppercase shadow-none md:text-[11px]"
          >
            <span
              className="inline-flex size-1.5 rounded-full bg-emerald-400 animate-[status-dot-blink_2s_ease-in-out_infinite]"
              aria-hidden="true"
            />
            {profile.status}
          </Badge>

          <div className="space-y-5 md:space-y-6">
            <p className="max-w-xl text-xs font-medium tracking-[0.24em] text-primary uppercase">
              Product-oriented portfolio resume
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold tracking-[-0.04em] text-foreground md:text-7xl md:leading-[0.94]">
              <SplitText text={profile.name} splitType="chars" delay={1} duration={1.6} />
            </h1>
            <p className="max-w-4xl text-lg font-medium tracking-[-0.02em] text-foreground/84 md:text-2xl">
              <SplitText text={profile.title} splitType="chars" delay={0.28} duration={1.4} />
            </p>
            <div className="max-w-3xl text-4xl leading-7 text-muted-foreground whitespace-nowrap md:text-base">
              <TextType
                typingSpeed={64}
                pauseDuration={1800}
                showCursor
                cursorCharacter="_"
                texts={profile.tagline}
                deletingSpeed={34}
                variableSpeedEnabled={false}
                variableSpeedMin={60}
                variableSpeedMax={120}
                cursorBlinkDuration={0.6}
              />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 md:mt-10">
            <Button
              asChild
              size="lg"
              className="relative w-[132px] overflow-hidden font-bold bg-transparent shadow-none hover:bg-transparent hover:shadow-none hover:translate-y-0"
              style={{ color: hovered ? "hsl(var(--primary))" : "white" }}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              <a href="#about">
                {/* 动画背景层 */}
                <span
                  className="absolute inset-0 m-auto transition-all duration-300 backdrop-blur-sm"
                  style={{
                    width: hovered ? "44px" : "100%",
                    height: "100%",
                    borderRadius: "9999px",
                    background: hovered
                      ? "hsl(var(--background) / 0.52)"
                      : "hsl(var(--primary))",
                    border: hovered ? "1px solid hsl(var(--border) / 0.75)" : "none",
                    boxShadow: hovered ? "none" : "0 16px 36px -22px hsl(var(--primary) / 0.8)",
                  }}
                />
                <span
                  className="absolute inset-0 flex items-center justify-center transition-all duration-300 z-10"
                  style={{
                    opacity: hovered ? 1 : 0,
                    transform: hovered ? "translateY(0)" : "translateY(8px)",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 5v14M5 12l7 7 7-7" />
                  </svg>
                </span>
                <span
                  className="relative z-10 transition-all duration-300"
                  style={{
                    opacity: hovered ? 0 : 1,
                    transform: hovered ? "translateY(-8px)" : "translateY(0)",
                  }}
                >
                  {t.hero.primaryCta}
                </span>
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="min-w-[132px] font-bold">
              <a href="#contact">{t.hero.secondaryCta}</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
