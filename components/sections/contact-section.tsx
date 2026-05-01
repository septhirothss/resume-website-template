"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { profileData } from "@/data/profile";
import { useLanguage } from "@/lib/i18n";

export function ContactSection() {
  const { language, t } = useLanguage();
  const profile = profileData[language];

  return (
    <section id="contact" className="py-10 md:py-16">
      <div className="container">
        <Card className="border-border/65 bg-card/72 shadow-[0_28px_80px_-48px_hsl(var(--foreground)/0.38)]">
          <CardHeader className="space-y-3">
            <p className="text-xs tracking-[0.22em] text-primary uppercase">Contact</p>
            <CardTitle className="text-2xl text-primary md:text-3xl">{t.contact.title}</CardTitle>
            <p className="max-w-2xl text-sm leading-7 text-muted-foreground md:text-[15px]">{t.contact.subtitle}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 text-sm md:grid-cols-3 md:text-[15px]">
              <ContactRow label={t.contact.phone} value={profile.phone} />
              <ContactRow label={t.contact.email} value={profile.email} />
              <ContactRow label={t.contact.location} value={profile.location} />
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function ContactRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.1rem] border border-border/60 bg-background/38 px-4 py-4 backdrop-blur-sm">
      <p className="text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">{label}</p>
      <p className="mt-2 text-sm font-medium text-foreground md:text-[15px]">{value}</p>
    </div>
  );
}
