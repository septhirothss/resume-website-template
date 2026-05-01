"use client";

import { Globe, Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage, type Language } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

const navItems: { key: "about" | "skills" | "contact" | "profileTimeline" | "workShowcase"; href: string }[] = [
  { key: "about", href: "#top" },
  { key: "profileTimeline", href: "#profile-timeline" },
  { key: "skills", href: "#skills" },
  { key: "workShowcase", href: "#work-showcase" },
  { key: "contact", href: "#contact" },
];

export function SiteHeader() {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/72 backdrop-blur-2xl supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="text-xs font-semibold tracking-[0.28em] text-primary uppercase sm:text-sm"
        >
          RESUME
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-border/65 bg-card/55 p-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={
                item.href === "#top"
                  ? (e) => {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  : undefined
              }
              className="rounded-full px-2.5 py-1 text-xs tracking-[0.1em] text-muted-foreground uppercase transition-colors duration-150 hover:text-foreground"
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2 px-3" onClick={toggleTheme}>
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            <span className="hidden sm:inline">{theme === "dark" ? t.theme.light : t.theme.dark}</span>
          </Button>
          <LanguageSwitcher language={language} setLanguage={setLanguage} />
        </div>
      </div>
    </header>
  );
}

function LanguageSwitcher({
  language,
  setLanguage,
}: {
  language: Language;
  setLanguage: (lang: Language) => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 px-3">
          <Globe className="size-4" />
          {language.toUpperCase()}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="border-border/70 bg-card/95 backdrop-blur-xl">
        <DropdownMenuItem onClick={() => setLanguage("zh")}>中文</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLanguage("en")}>English</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
