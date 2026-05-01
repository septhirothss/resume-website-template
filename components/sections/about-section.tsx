"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { profileData } from "@/data/profile";
import { currentAge } from "@/data/career";
import { useLanguage } from "@/lib/i18n";

export function AboutSection() {
  const { language, t } = useLanguage();
  const profile = profileData[language];

  const highlightText = (text: string, words: readonly string[]) => {
    if (!words.length) {
      return text;
    }

    const escapedWords = words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const pattern = new RegExp(`(${escapedWords.join("|")})`, "g");

    return text.split(pattern).map((part, index) => {
      if (!words.includes(part)) {
        return part;
      }

      return (
        <span
          key={`${part}-${index}`}
          className="font-semibold whitespace-nowrap text-primary underline decoration-primary/45 decoration-[0.08em] underline-offset-[0.22em]"
        >
          {part}
        </span>
      );
    });
  };

  return (
    <section id="about" className=" scroll-mt-[30px] py-10 md:py-14">
      <div className="container grid gap-6 lg:grid-cols-[1.35fr_0.95fr]">
        <Card className="border-border/65 bg-card/70 shadow-[0_20px_56px_-38px_hsl(var(--foreground)/0.35)]">
          <CardHeader className="space-y-3">
            <p className="text-xs tracking-[0.22em] text-primary uppercase">Author statement</p>
            <CardTitle className="text-2xl text-primary md:text-[2rem]">{t.about.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5 text-[15px] leading-8 text-foreground/88 [overflow-wrap:normal] [word-break:normal] md:text-base">
            <p>{highlightText(t.about.summary, t.about.summaryHighlightWords)}</p>
            <p>{highlightText(t.about.summary2, t.about.summaryHighlightWords)}</p>
            <p>{highlightText(t.about.summary3, t.about.summaryHighlightWords)}</p>
          </CardContent>
        </Card>

        <Card className="border-border/65 bg-card/62">
          <CardHeader className="space-y-3">
            <p className="text-xs tracking-[0.22em] text-primary uppercase">Index</p>
            <CardTitle className="text-2xl text-primary md:text-[2rem]">{t.about.detailsTitle}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-sm md:text-[15px]">
            <InfoRow label={t.about.age} value={String(currentAge)} />
            <InfoRow label={t.about.gender} value={t.about.genderValue} />
            <InfoRow label={t.about.location} value={profile.location} />
            <InfoRow label={t.about.education} value={profile.education} />
            <InfoRow label={t.about.major} value={profile.major} />
            <InfoRow label={t.about.english} value={profile.english} />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[92px_1fr] gap-3 border-b border-border/45 py-2.5 last:border-b-0 last:pb-0 first:pt-0">
      <span className="text-[11px] font-medium tracking-[0.16em] text-muted-foreground uppercase">{label}</span>
      <span className="font-medium text-foreground/88">{value}</span>
    </div>
  );
}
