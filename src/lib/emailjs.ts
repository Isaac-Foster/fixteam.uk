// Envio do formulário pelo EmailJS. O layout do e-mail fica nos templates do painel do EmailJS;
// o HTML para colar lá está em emailjs/*.html.
// Docs: https://www.emailjs.com/docs/sdk/send/

import emailjs, { EmailJSResponseStatus } from "@emailjs/browser";
import { dictionaries, format, type Lang } from "@/locales";
import type { ContactErrorCode, ContactInput } from "@/lib/contact";

// IDs fixos do EmailJS. São públicos por design (vão para o navegador de qualquer forma);
// a proteção é a lista de domínios permitidos em Account > Security.
// Os IDs do serviço e do template são definidos ao criá-los no painel (ver README.md).
const SERVICE_ID = "service_fixteam";
const TEMPLATE_ID = "template_contato";
const PUBLIC_KEY = "vLAiluFZGzcOmZHdE";

export class ContactSendError extends Error {
  constructor(readonly code: ContactErrorCode | "network") {
    super(code);
    this.name = "ContactSendError";
  }
}

// Variáveis usadas nos templates. As "reply_*" alimentam a resposta automática no idioma do visitante.
function templateParams(data: ContactInput, lang: Lang): Record<string, string> {
  const t = dictionaries[lang];
  const subjectLabel = t.contact.form.subject.options[data.subject];

  return {
    from_name: data.name,
    email: data.email,
    subject: dictionaries.pt.contact.form.subject.options[data.subject],
    message: data.message,
    language: lang === "pt" ? "Português" : "Inglês",
    reply_subject: `${t.email.confirmSubject} – FixTeam`,
    reply_greeting: format(t.email.greeting, { name: data.name }),
    reply_body: format(t.email.body, { subject: subjectLabel }),
    reply_hint: t.email.replyHint,
    reply_copy_title: t.email.copyTitle,
    reply_signature: t.email.signature,
  };
}

export async function sendContactEmail(data: ContactInput, lang: Lang): Promise<void> {
  try {
    await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams(data, lang), {
      publicKey: PUBLIC_KEY,
      // Bloqueia envios repetidos do mesmo navegador em sequência.
      limitRate: { id: "contact-form", throttle: 10_000 },
    });
  } catch (error) {
    console.error("[contact] falha no EmailJS:", error);
    if (error instanceof EmailJSResponseStatus) {
      if (error.status === 429) throw new ContactSendError("rate_limit");
      if (error.status === 0) throw new ContactSendError("network");
    }
    throw new ContactSendError("send_failed");
  }
}

// O aviso no Discord é complemento: se falhar, o e-mail já foi enviado e o visitante não vê erro.
export function notifyDiscord(data: ContactInput): void {
  fetch("/api/discord-notify", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data),
    keepalive: true,
  }).catch(() => {});
}
