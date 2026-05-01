"use client";

import { Bot, BarChart3, Truck, Wrench, Code2, Languages, type LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { skillsData } from "@/data/skills";
import { useLanguage } from "@/lib/i18n";

export function SkillsSection() {
  const { language, t } = useLanguage();
  const skills = skillsData[language];

  return (
    <section id="skills" className="scroll-mt-[30px] py-10 md:py-14">
      <div className="container space-y-6">
        <div>
          <p className="mb-1.5 text-xs tracking-[0.22em] text-primary uppercase">Professional Skills</p>
          <h2 className="text-2xl font-semibold tracking-tight text-primary md:text-3xl">{t.skills.title}</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <SkillCard title={t.skills.supplyChain} items={skills.supplyChain} icon={Truck} />
          <SkillCard title={t.skills.aiProduct} items={skills.aiProduct} icon={Bot} />
          <SkillCard title={t.skills.dataAnalysis} items={skills.dataAnalysis} icon={BarChart3} />
          <SkillCard title={t.skills.productTools} items={skills.productTools} icon={Wrench} />
          <SkillCard title={t.skills.techUnderstanding} items={skills.techUnderstanding} icon={Code2} />
          <SkillCard title={t.skills.english} items={skills.english} icon={Languages} />
        </div>
      </div>
    </section>
  );
}

function SkillCard({
  title,
  items,
  icon: Icon,
}: {
  title: string;
  items: string[];
  icon: LucideIcon;
}) {
  return (
    <Card className="min-h-full border-border/65 bg-card/66 hover:-translate-y-0.5 hover:border-foreground/14 hover:bg-card/78">
      <CardHeader className="gap-3 pb-3">
        <div className="flex size-9 items-center justify-center rounded-full border border-border/65 bg-background/55">
          <Icon className="size-4 text-primary" />
        </div>
        <CardTitle className="text-base leading-tight">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2.5 overflow-hidden">
        {items.map((item) => (
          <Badge key={item} variant="outline" className="max-w-full whitespace-normal break-words bg-background/35 text-[10px] leading-4">
            {item}
          </Badge>
        ))}
      </CardContent>
    </Card>
  );
}
