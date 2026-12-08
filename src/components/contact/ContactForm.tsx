"use client";

import { CircleAlert, CircleCheck, LoaderCircle, TriangleAlert } from "lucide-react";
import { useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { buttonStyles } from "@/components/shared/Buttons";
import { toLatinDigits } from "@/lib/format";
import { buildWhatsappUrl, cn, isConfigured } from "@/lib/utils";
import type { ContactFormCopy } from "@/types";

type FieldName = "name" | "phone" | "email" | "subject" | "message";
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "blocked" | "notConfigured" | "invalid";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?\d{10,15}$/;
const FIELD_ORDER: FieldName[] = ["name", "phone", "email", "subject", "message"];

interface ContactFormProps {
  copy: ContactFormCopy;
  whatsappNumber: string;
  initialSubject: string;
  vehicleName?: string;
}

function validateField(field: FieldName, raw: string, copy: ContactFormCopy): string | undefined {
  const value = raw.trim();
  switch (field) {
    case "name":
      if (!value) return copy.errors.required;
      return value.length < 2 ? copy.errors.name : undefined;
    case "phone": {
      if (!value) return copy.errors.required;
      const normalized = toLatinDigits(value).replace(/[\s\-().]/g, "");
      return PHONE_PATTERN.test(normalized) ? undefined : copy.errors.phone;
    }
    case "email":
      if (!value) return undefined; // optional
      return EMAIL_PATTERN.test(value) ? undefined : copy.errors.email;
    case "subject":
      return value ? undefined : copy.errors.required;
    case "message":
      if (!value) return copy.errors.required;
      return value.length < 10 ? copy.errors.message : undefined;
  }
}

function validateAll(values: FormValues, copy: ContactFormCopy): FormErrors {
  const errors: FormErrors = {};
  FIELD_ORDER.forEach((field) => {
    const error = validateField(field, values[field], copy);
    if (error) errors[field] = error;
  });
  return errors;
}

function buildMessage(values: FormValues, copy: ContactFormCopy, vehicleName?: string): string {
  const w = copy.whatsapp;
  const lines = [
    w.greeting,
    "",
    `${w.name}: ${values.name.trim()}`,
    `${w.phone}: ${values.phone.trim()}`,
  ];
  if (values.email.trim()) lines.push(`${w.email}: ${values.email.trim()}`);
  if (vehicleName) lines.push(`${w.vehicle}: ${vehicleName}`);
  lines.push(`${w.subject}: ${values.subject.trim()}`, "", `${w.message}:`, values.message.trim());
  return lines.join("\n");
}

function Field({
  id,
  label,
  error,
  optionalLabel,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optionalLabel?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-semibold text-navy">
        <span>{label}</span>
        {optionalLabel ? <span className="text-xs font-normal text-muted">{optionalLabel}</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-sm text-racing-dark">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm({ copy, whatsappNumber, initialSubject, vehicleName }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>({ name: "", phone: "", email: "", subject: initialSubject, message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [waUrl, setWaUrl] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const inputClass = (field: FieldName) =>
    cn(
      "w-full rounded-md border bg-white px-4 py-3 text-base text-navy placeholder:text-muted/70 focus:outline-none focus:ring-2",
      errors[field]
        ? "border-racing-dark focus:ring-racing/25"
        : "border-line focus:border-navy focus:ring-navy/15",
    );

  const a11y = (field: FieldName) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
  });

  const onChange = (field: FieldName) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = event.target.value;
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: validateField(field, value, copy) }));
  };

  const onBlur = (field: FieldName) => () =>
    setErrors((current) => ({ ...current, [field]: validateField(field, values[field], copy) }));

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validateAll(values, copy);
    setErrors(nextErrors);
    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setStatus("invalid");
      formRef.current?.querySelector<HTMLElement>(`#contact-${firstInvalid}`)?.focus();
      return;
    }

    const url = isConfigured(whatsappNumber)
      ? buildWhatsappUrl(whatsappNumber, buildMessage(values, copy, vehicleName))
      : null;
    if (!url) {
      setStatus("notConfigured");
      setWaUrl(null);
      return;
    }

    setStatus("submitting");
    setWaUrl(url);
    const opened = window.open(url, "_blank");
    if (opened) opened.opener = null;
    window.setTimeout(() => setStatus(opened ? "success" : "blocked"), 700);
  };

  const submitting = status === "submitting";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label={copy.labels.name} error={errors.name}>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={onChange("name")}
            onBlur={onBlur("name")}
            placeholder={copy.placeholders.name}
            className={inputClass("name")}
            {...a11y("name")}
          />
        </Field>
        <Field id="contact-phone" label={copy.labels.phone} error={errors.phone}>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={onChange("phone")}
            onBlur={onBlur("phone")}
            placeholder={copy.placeholders.phone}
            className={inputClass("phone")}
            {...a11y("phone")}
          />
        </Field>
      </div>
      <Field id="contact-email" label={copy.labels.email} optionalLabel={copy.optional} error={errors.email}>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={onChange("email")}
          onBlur={onBlur("email")}
          placeholder={copy.placeholders.email}
          className={inputClass("email")}
          {...a11y("email")}
        />
      </Field>
      <Field id="contact-subject" label={copy.labels.subject} error={errors.subject}>
        <input
          id="contact-subject"
          name="subject"
          value={values.subject}
          onChange={onChange("subject")}
          onBlur={onBlur("subject")}
          placeholder={copy.placeholders.subject}
          className={inputClass("subject")}
          {...a11y("subject")}
        />
      </Field>
      <Field id="contact-message" label={copy.labels.message} error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          value={values.message}
          onChange={onChange("message")}
          onBlur={onBlur("message")}
          placeholder={copy.placeholders.message}
          className={cn(inputClass("message"), "resize-y")}
          {...a11y("message")}
        />
      </Field>

      <button type="submit" disabled={submitting} className={buttonStyles("primary", "w-full sm:w-auto")}>
        {submitting ? <LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> : null}
        {submitting ? copy.submitting : copy.submit}
      </button>

      <div aria-live="polite" className="empty:hidden">
        {status === "invalid" ? (
          <p role="alert" className="flex items-start gap-3 rounded-md border border-racing-dark/30 bg-racing/5 p-4 text-sm text-racing-dark">
            <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {copy.status.invalid}
          </p>
        ) : null}
        {status === "success" ? (
          <div className="flex items-start gap-3 rounded-md border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-950">
            <CircleCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <div>
              <p className="font-bold">{copy.status.successTitle}</p>
              <p className="mt-1">{copy.status.successBody}</p>
            </div>
          </div>
        ) : null}
        {status === "blocked" ? (
          <div className="flex items-start gap-3 rounded-md border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
            <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <div>
              <p className="font-bold">{copy.status.popupBlockedTitle}</p>
              <p className="mt-1">{copy.status.popupBlockedBody}</p>
              {waUrl ? (
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-semibold underline">
                  {copy.status.openManually}
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
        {status === "notConfigured" ? (
          <div className="flex items-start gap-3 rounded-md border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
            <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <div>
              <p className="font-bold">{copy.status.notConfiguredTitle}</p>
              <p className="mt-1">{copy.status.notConfiguredBody}</p>
            </div>
          </div>
        ) : null}
      </div>
    </form>
  );
}
