"use client";

import { SiteHeader } from "@/components/layout/site-header";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProfileTimelineSection } from "@/components/sections/profile-timeline-section";
import { ShowcaseSection } from "@/components/sections/showcase-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { LanguageProvider } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";

export default function Home() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-background text-foreground">
          <SiteHeader />
          <main>
            <HeroSection />
            <AboutSection />
            <ProfileTimelineSection />
            <SkillsSection />
            <ShowcaseSection />
            <ContactSection />
          </main>
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
