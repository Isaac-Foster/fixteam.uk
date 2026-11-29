"use client";

import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import { useI18n } from "@/lib/i18n";

// Mostra o que um robô de RPA faz, passo a passo, em vez de uma ilustração genérica.
export default function RunPanel() {
  const { t } = useI18n();
  const run = t.hero.run;

  return (
    <figure className="rounded-md border border-petrol-line bg-petrol-raised text-on-petrol">
      <figcaption className="flex flex-col gap-0.5 border-b sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 border-petrol-line px-5 py-4">
        <span className="font-semibold">{run.title}</span>
        <span className="text-sm text-on-petrol-muted">{run.label}</span>
      </figcaption>

      <ol className="px-5 py-2">
        {run.steps.map((step, index) => (
          <li
            key={index}
            className="run-step flex items-center gap-3 border-b border-petrol-line/50 py-3 last:border-b-0"
            style={{ "--i": index } as CSSProperties}
          >
            <span className="relative flex size-5 shrink-0 items-center justify-center rounded-full border border-petrol-line">
              <span className="run-check absolute inset-0 flex items-center justify-center rounded-full bg-signal text-petrol">
                <Check size={13} strokeWidth={3} aria-hidden />
              </span>
            </span>
            <span className="flex-1 text-[0.95rem]">{step.label}</span>
            <span className="text-sm text-on-petrol-muted tabular-nums">{step.time}</span>
          </li>
        ))}
      </ol>

      <div className="px-5 pb-5">
        <div className="h-1.5 overflow-hidden rounded-full bg-petrol-line">
          <div className="run-bar h-full rounded-full bg-signal" />
        </div>
        <p className="run-done mt-3 flex items-center justify-between gap-4 text-sm text-on-petrol-muted">
          <span>{run.total}</span>
          <span className="font-semibold text-signal">{run.status}</span>
        </p>
      </div>
    </figure>
  );
}
