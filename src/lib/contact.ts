// Validação usada pelo formulário (cliente) e por /api/discord-notify (servidor).

export const SUBJECTS = ["rpa", "website", "webapp", "other"] as const;
export type Subject = (typeof SUBJECTS)[number];

export interface ContactInput {
  name: string;
  email: string;
  subject: Subject;
  message: string;
}

export type ContactField = keyof ContactInput;

export const LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  messageMin: 10,
  messageMax: 5000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isSubject(value: string): value is Subject {
  return (SUBJECTS as readonly string[]).includes(value);
}

export function validateContact(raw: Record<string, unknown>): {
  data: ContactInput | null;
  errors: ContactField[];
} {
  const text = (value: unknown) => (typeof value === "string" ? value : "");

  // Junta espaços e quebras de linha para o nome poder ir no assunto do e-mail.
  const name = text(raw.name).replace(/\s+/g, " ").trim();
  const email = text(raw.email).trim();
  const subject = text(raw.subject);
  const message = text(raw.message).trim();

  const errors: ContactField[] = [];
  if (name.length < LIMITS.nameMin || name.length > LIMITS.nameMax) errors.push("name");
  if (email.length > LIMITS.emailMax || !EMAIL_PATTERN.test(email)) errors.push("email");
  if (!isSubject(subject)) errors.push("subject");
  if (message.length < LIMITS.messageMin || message.length > LIMITS.messageMax) errors.push("message");

  if (errors.length > 0 || !isSubject(subject)) return { data: null, errors };
  return { data: { name, email, subject, message }, errors };
}

export type ContactErrorCode = "invalid" | "rate_limit" | "send_failed" | "not_configured";

export type ContactResponse =
  | { ok: true }
  | { ok: false; error: ContactErrorCode; fields?: ContactField[] };
