"use client";

import { useRef, useState } from "react";
import { CircleCheck, LoaderCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { format } from "@/locales";
import { LIMITS, SUBJECTS, validateContact, type ContactErrorCode, type ContactField } from "@/lib/contact";
import { ContactSendError, notifyDiscord, sendContactEmail } from "@/lib/emailjs";

type Values = Record<ContactField, string>;

const EMPTY: Values = { name: "", email: "", subject: "", message: "" };

const fieldClass =
  "block w-full rounded-sm border border-line bg-surface px-3.5 py-2.5 text-ink placeholder:text-muted/70 transition-[border-color,box-shadow] duration-150 hover:border-muted/60 focus:border-signal-ink focus:shadow-[0_0_0_3px_rgb(25_211_218/0.35)] focus:outline-none aria-invalid:border-danger aria-invalid:focus:shadow-[0_0_0_3px_rgb(180_35_24/0.2)] disabled:opacity-60";

export default function ContactForm() {
  const { t, lang } = useI18n();
  const form = t.contact.form;

  const [values, setValues] = useState<Values>(EMPTY);
  const [invalid, setInvalid] = useState<ContactField[]>([]);
  const [error, setError] = useState<ContactErrorCode | "network" | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [sentTo, setSentTo] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);

  const update = (field: ContactField) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setInvalid((current) => current.filter((f) => f !== field));
  };

  const focusFirstInvalid = (fields: ContactField[]) => {
    const first = (["name", "email", "subject", "message"] as const).find((f) => fields.includes(f));
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const { data, errors } = validateContact(values);
    if (!data) {
      setInvalid(errors);
      setError("invalid");
      focusFirstInvalid(errors);
      return;
    }

    const finish = () => {
      setSentTo(data.email);
      setValues(EMPTY);
      setStatus("sent");
    };

    // Campo armadilha preenchido: é bot. Finge sucesso sem gastar envio.
    if (honeypotRef.current?.value) {
      finish();
      return;
    }

    setStatus("sending");
    try {
      await sendContactEmail(data, lang);
      notifyDiscord(data);
      finish();
    } catch (sendError) {
      setStatus("idle");
      setError(sendError instanceof ContactSendError ? sendError.code : "send_failed");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="rounded-md border border-line bg-paper p-6 sm:p-8">
        <CircleCheck className="text-signal-ink" size={28} strokeWidth={1.75} aria-hidden />
        <p className="mt-4 text-xl font-semibold">{form.success.title}</p>
        <p className="mt-2 text-muted">{format(form.success.text, { email: sentTo })}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 font-semibold text-signal-ink underline decoration-2 underline-offset-4 hover:text-ink"
        >
          {form.success.again}
        </button>
      </div>
    );
  }

  const sending = status === "sending";
  const describedBy = (field: ContactField, extra?: string) =>
    [invalid.includes(field) ? `${field}-error` : null, extra].filter(Boolean).join(" ") || undefined;

  const fieldError = (field: ContactField) =>
    invalid.includes(field) ? (
      <p id={`${field}-error`} className="mt-1.5 text-sm text-danger">
        {form.errors[field]}
      </p>
    ) : null;

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-md border border-line bg-paper p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">
            {form.name.label}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={LIMITS.nameMax}
            value={values.name}
            onChange={update("name")}
            placeholder={form.name.placeholder}
            aria-invalid={invalid.includes("name") || undefined}
            aria-describedby={describedBy("name")}
            disabled={sending}
            className={fieldClass}
          />
          {fieldError("name")}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">
            {form.email.label}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={LIMITS.emailMax}
            value={values.email}
            onChange={update("email")}
            placeholder={form.email.placeholder}
            aria-invalid={invalid.includes("email") || undefined}
            aria-describedby={describedBy("email")}
            disabled={sending}
            className={fieldClass}
          />
          {fieldError("email")}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="subject" className="mb-1.5 block text-sm font-semibold">
          {form.subject.label}
        </label>
        <select
          id="subject"
          name="subject"
          value={values.subject}
          onChange={update("subject")}
          aria-invalid={invalid.includes("subject") || undefined}
          aria-describedby={describedBy("subject")}
          disabled={sending}
          className={`${fieldClass} appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20fill='none'%20stroke='%230e2a30'%20stroke-width='1.75'%20viewBox='0%200%2024%2024'%3E%3Cpath%20d='m6%209%206%206%206-6'/%3E%3C/svg%3E")] bg-[right_0.875rem_center] bg-no-repeat pr-10 ${values.subject ? "" : "text-muted"}`}
        >
          <option value="" disabled>
            {form.subject.placeholder}
          </option>
          {SUBJECTS.map((subject) => (
            <option key={subject} value={subject} className="text-ink">
              {form.subject.options[subject]}
            </option>
          ))}
        </select>
        {fieldError("subject")}
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">
          {form.message.label}
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          maxLength={LIMITS.messageMax}
          value={values.message}
          onChange={update("message")}
          placeholder={form.message.placeholder}
          aria-invalid={invalid.includes("message") || undefined}
          aria-describedby={describedBy("message", "message-hint")}
          disabled={sending}
          className={`${fieldClass} resize-y`}
        />
        {fieldError("message") ?? (
          <p id="message-hint" className="mt-1.5 text-sm text-muted">
            {form.message.hint}
          </p>
        )}
      </div>

      {/* Campo armadilha para bots: fica fora da tela e fora da navegação por teclado. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input ref={honeypotRef} id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {error && (
        <p role="alert" className="mt-5 rounded-sm bg-danger-soft px-3.5 py-2.5 text-sm text-danger">
          {form.errors[error]}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-petrol px-6 font-semibold text-on-petrol transition-colors hover:bg-petrol-raised active:translate-y-px disabled:cursor-progress disabled:opacity-80 sm:w-auto"
      >
        {sending && <LoaderCircle size={18} className="animate-spin motion-reduce:animate-none" aria-hidden />}
        {sending ? form.sending : form.submit}
      </button>
    </form>
  );
}
