"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { Lang } from "@/locales";

const LANGS: { code: Lang; label: string; name: string }[] = [
  { code: "pt", label: "PT", name: "Português" },
  { code: "en", label: "EN", name: "English" },
];

function LanguageSwitch() {
  const { lang, setLang, t } = useI18n();

  return (
    <div role="group" aria-label={t.nav.language} className="flex rounded-sm border border-petrol-line p-0.5 text-sm">
      {LANGS.map((option) => (
        <button
          key={option.code}
          type="button"
          lang={option.code}
          aria-label={option.name}
          aria-pressed={lang === option.code}
          onClick={() => setLang(option.code)}
          className="min-h-8 min-w-9 rounded-[3px] px-2 font-medium text-on-petrol-muted transition-colors hover:text-on-petrol aria-pressed:bg-petrol-raised aria-pressed:text-on-petrol"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const { t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "#servicos", label: t.nav.services },
    { href: "#processo", label: t.nav.process },
    { href: "#sobre", label: t.nav.about },
    { href: "#contato", label: t.nav.contact },
  ];

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <header className="on-petrol sticky top-0 z-50 border-b border-petrol-line bg-petrol text-on-petrol">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="#inicio" aria-label="FixTeam" className="shrink-0">
          <Image src="/logo.png" alt="FixTeam" width={464} height={90} priority className="h-auto w-[124px]" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-[0.95rem] text-on-petrol-muted transition-colors hover:text-on-petrol">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitch />
          <Link
            href="#contato"
            className="rounded-sm bg-signal px-4 py-2 text-[0.95rem] font-semibold text-petrol transition-colors hover:bg-signal-hover active:translate-y-px"
          >
            {t.nav.cta}
          </Link>
        </div>

        <button
          type="button"
          className="-mr-2 flex size-11 items-center justify-center text-on-petrol md:hidden"
          aria-expanded={isOpen}
          aria-controls="menu-mobile"
          aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={24} strokeWidth={1.75} /> : <Menu size={24} strokeWidth={1.75} />}
        </button>
      </div>

      {isOpen && (
        <div id="menu-mobile" className="border-t border-petrol-line md:hidden">
          <nav aria-label="Principal" className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-petrol-line/60 py-3 text-on-petrol-muted hover:text-on-petrol"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center justify-between gap-4 pt-4 pb-2">
              <LanguageSwitch />
              <Link
                href="#contato"
                onClick={() => setIsOpen(false)}
                className="rounded-sm bg-signal px-4 py-2.5 font-semibold text-petrol hover:bg-signal-hover"
              >
                {t.nav.cta}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
