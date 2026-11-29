"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import RunPanel from "@/components/run-panel";
import ContactForm from "@/components/contact-form";
import { useI18n } from "@/lib/i18n";

// Barrinha ciano da logo, usada como marcador da marca.
function SignalBar({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`inline-block h-1.5 w-8 rounded-full bg-signal ${className}`} />;
}

export default function Home() {
  const { t } = useI18n();

  return (
    <>
      <Navbar />

      <main>
        <section id="inicio" className="on-petrol bg-petrol text-on-petrol">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-14 pb-20 sm:px-6 md:pt-20 md:pb-28 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <h1 className="font-wide text-[2.35rem] leading-[1.08] font-extrabold tracking-[-0.015em] text-balance sm:text-5xl lg:text-[3.4rem]">
                {t.hero.title}
              </h1>
              <p className="mt-6 max-w-[34rem] text-lg text-on-petrol-muted">{t.hero.lead}</p>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link
                  href="#contato"
                  className="rounded-sm bg-signal px-6 py-3.5 font-semibold text-petrol transition-colors hover:bg-signal-hover active:translate-y-px"
                >
                  {t.hero.primary}
                </Link>
                <Link
                  href="#servicos"
                  className="font-semibold text-on-petrol underline decoration-petrol-line decoration-2 underline-offset-[6px] transition-colors hover:decoration-signal"
                >
                  {t.hero.secondary}
                </Link>
              </div>
            </div>

            <RunPanel />
          </div>
        </section>

        <section id="servicos" aria-labelledby="servicos-titulo" className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-4 md:grid-cols-[1fr_1.3fr] md:items-end md:gap-16">
              <h2 id="servicos-titulo" className="font-wide text-3xl font-bold tracking-[-0.01em] md:text-[2.6rem] md:leading-tight">
                {t.services.title}
              </h2>
              <p className="max-w-xl text-lg text-muted">{t.services.lead}</p>
            </div>

            <ul className="mt-14">
              {t.services.items.map((service) => (
                <li
                  key={service.name}
                  className="grid gap-4 border-t border-line py-9 last:border-b md:grid-cols-[1fr_1.3fr] md:gap-16 lg:grid-cols-[1fr_1.1fr_0.9fr]"
                >
                  <h3 className="font-wide text-xl font-bold md:text-2xl">{service.name}</h3>
                  <p className="text-muted">{service.text}</p>
                  <div className="md:col-start-2 lg:col-start-auto">
                    <p className="sr-only">{t.services.examplesLabel}</p>
                    <ul className="space-y-2">
                      {service.examples.map((example) => (
                        <li key={example} className="flex items-baseline gap-3 text-[0.95rem]">
                          <SignalBar className="w-3 shrink-0 -translate-y-[3px]" />
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="processo" aria-labelledby="processo-titulo" className="on-petrol bg-petrol py-20 text-on-petrol md:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 id="processo-titulo" className="font-wide text-3xl font-bold tracking-[-0.01em] md:text-[2.6rem] md:leading-tight">
              {t.process.title}
            </h2>
            <p className="mt-4 max-w-xl text-lg text-on-petrol-muted">{t.process.lead}</p>

            <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {t.process.steps.map((step, index) => (
                <li key={step.title} className="relative border-t border-petrol-line pt-7">
                  <SignalBar className="absolute -top-[3.5px] left-0" />
                  <span className="font-wide text-4xl font-bold text-on-petrol-muted tabular-nums" aria-hidden>
                    {index + 1}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 text-on-petrol-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="sobre" aria-labelledby="sobre-titulo" className="py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-[1fr_1.3fr] md:gap-16">
            <h2 id="sobre-titulo" className="font-wide text-3xl font-bold tracking-[-0.01em] md:text-[2.6rem] md:leading-tight">
              {t.about.title}
            </h2>
            <div>
              {t.about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mb-5 max-w-[38rem] text-lg text-muted first:text-ink">
                  {paragraph}
                </p>
              ))}
              <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
                {t.about.facts.map((fact) => (
                  <div key={fact.term}>
                    <dt className="text-sm text-muted">{fact.term}</dt>
                    <dd className="mt-1 font-semibold">{fact.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="contato" aria-labelledby="contato-titulo" className="border-t border-line bg-surface py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.25fr] lg:grid-rows-[auto_1fr]">
            <div>
              <h2 id="contato-titulo" className="font-wide text-3xl font-bold tracking-[-0.01em] md:text-[2.6rem] md:leading-tight">
                {t.contact.title}
              </h2>
              <p className="mt-4 max-w-md text-lg text-muted">{t.contact.lead}</p>
            </div>

            {/* No celular o formulário vem logo depois do título; no desktop fica na coluna da direita. */}
            <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-2">
              <ContactForm />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-muted">{t.contact.channelsTitle}</h3>
              <dl className="mt-3 divide-y divide-line border-y border-line">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3.5">
                  <dt className="text-muted">{t.contact.emailLabel}</dt>
                  <dd>
                    <a href="mailto:contact@fixteam.uk" className="font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-signal-ink">
                      contact@fixteam.uk
                    </a>
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3.5">
                  <dt className="text-muted">{t.contact.discordLabel}</dt>
                  <dd>
                    <a
                      href="https://discord.gg/hhRKPYt2gP"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-signal-ink"
                    >
                      discord.gg/fixteam
                    </a>
                  </dd>
                </div>
              </dl>

              <h3 className="mt-12 text-sm font-semibold text-muted">{t.contact.faqTitle}</h3>
              <div className="mt-3 border-t border-line">
                {t.contact.faq.map((item) => (
                  <details key={item.q} className="group border-b border-line">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <Plus
                        size={18}
                        strokeWidth={2}
                        aria-hidden
                        className="shrink-0 text-muted transition-transform duration-200 ease-(--ease-out) group-open:rotate-45"
                      />
                    </summary>
                    <p className="pb-5 text-muted">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
