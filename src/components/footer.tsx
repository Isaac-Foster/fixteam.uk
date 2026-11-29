"use client";

import Link from "next/link";
import Image from "next/image";
import { useI18n } from "@/lib/i18n";

export default function Footer() {
  const { t } = useI18n();

  const links = [
    { href: "#servicos", label: t.nav.services },
    { href: "#processo", label: t.nav.process },
    { href: "#sobre", label: t.nav.about },
    { href: "#contato", label: t.nav.contact },
  ];

  return (
    <footer className="on-petrol border-t border-petrol-line bg-petrol text-on-petrol">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image src="/logo.png" alt="FixTeam" width={464} height={90} className="h-auto w-[132px]" />
          <p className="mt-4 max-w-xs text-on-petrol-muted">{t.footer.text}</p>
        </div>

        <nav aria-label="Rodapé">
          <ul className="space-y-2.5">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-on-petrol-muted transition-colors hover:text-on-petrol">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="space-y-2.5">
          <li>
            <a href="mailto:contact@fixteam.uk" className="text-on-petrol-muted transition-colors hover:text-on-petrol">
              contact@fixteam.uk
            </a>
          </li>
          <li>
            <a href="mailto:support@fixteam.uk" className="text-on-petrol-muted transition-colors hover:text-on-petrol">
              support@fixteam.uk
            </a>
          </li>
          <li>
            <a
              href="https://discord.gg/hhRKPYt2gP"
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-petrol-muted transition-colors hover:text-on-petrol"
            >
              Discord
            </a>
          </li>
        </ul>
      </div>

      <div className="border-t border-petrol-line">
        <p className="mx-auto max-w-6xl px-4 py-6 text-sm text-on-petrol-muted sm:px-6">
          © {new Date().getFullYear()} FixTeam. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
