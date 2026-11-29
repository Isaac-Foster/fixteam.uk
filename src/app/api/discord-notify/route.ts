import { NextResponse } from "next/server";
import { validateContact, type ContactResponse } from "@/lib/contact";
import { dictionaries } from "@/locales";

export const runtime = "nodejs";

// Avisa no Discord quando chega um contato. Roda no servidor para o webhook não aparecer no navegador.
// O e-mail em si sai pelo EmailJS, direto do formulário.

// Limite simples por IP. Vive na memória da instância: segura abuso casual, não substitui um WAF.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (hits.size > 1000) {
    for (const [key, times] of hits) {
      if (times.every((time) => now - time >= WINDOW_MS)) hits.delete(key);
    }
  }
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function reply(body: ContactResponse, status = 200) {
  return NextResponse.json(body, { status });
}

export async function POST(request: Request) {
  // NEXT_PUBLIC_DISCORD_WEBHOOK_URL é o nome antigo, já cadastrado na Vercel. Lido só aqui no servidor,
  // não vai para o navegador porque nenhum componente usa essa variável.
  const url = process.env.DISCORD_WEBHOOK_URL || process.env.NEXT_PUBLIC_DISCORD_WEBHOOK_URL;
  if (!url) return reply({ ok: false, error: "not_configured" }, 503);

  let raw: Record<string, unknown>;
  try {
    const body: unknown = await request.json();
    if (typeof body !== "object" || body === null) throw new Error("corpo inválido");
    raw = body as Record<string, unknown>;
  } catch {
    return reply({ ok: false, error: "invalid" }, 400);
  }

  const { data, errors } = validateContact(raw);
  if (!data) return reply({ ok: false, error: "invalid", fields: errors }, 422);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) return reply({ ok: false, error: "rate_limit" }, 429);

  const clip = (value: string, max: number) => (value.length > max ? `${value.slice(0, max - 1)}…` : value);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        allowed_mentions: { parse: [] },
        embeds: [
          {
            title: "Novo contato pelo site",
            color: 0x19d3da,
            fields: [
              { name: "Nome", value: clip(data.name, 256), inline: true },
              { name: "E-mail", value: clip(data.email, 256), inline: true },
              { name: "Assunto", value: dictionaries.pt.contact.form.subject.options[data.subject], inline: false },
              { name: "Mensagem", value: clip(data.message, 1024), inline: false },
            ],
            footer: { text: "fixteam.uk" },
          },
        ],
      }),
      signal: AbortSignal.timeout(5_000),
    });
    if (!response.ok) throw new Error(`Discord respondeu ${response.status}: ${await response.text()}`);
  } catch (error) {
    console.error("[discord-notify] falha ao avisar no Discord:", error);
    return reply({ ok: false, error: "send_failed" }, 502);
  }

  return reply({ ok: true });
}
