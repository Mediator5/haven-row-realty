"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LoaderCircle, Check } from "lucide-react";
import clsx from "clsx";
import type { FormType } from "@/lib/leads";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "select" | "textarea" | "number";
  placeholder?: string;
  required?: boolean;
  options?: string[];
  autoComplete?: string;
  half?: boolean;
  defaultValue?: string;
  rows?: number;
};

type Props = {
  formType: FormType;
  fields: Field[];
  submitLabel: string;
  successTitle: string;
  successBody: string;
  hidden?: Record<string, string>;
  note?: ReactNode;
  className?: string;
  tone?: "light" | "dark";
  compact?: boolean;
};

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function LeadForm({
  formType,
  fields,
  submitLabel,
  successTitle,
  successBody,
  hidden,
  note,
  className,
  tone = "light",
  compact = false,
}: Props) {
  const uid = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setStatus("sending");
    setError("");
    setFieldErrors({});
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType, source: window.location.pathname, ...hidden, ...data }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Record<string, string> };
      if (!res.ok || !json.ok) {
        setFieldErrors(json.fieldErrors ?? {});
        setError(json.error ?? "Something went wrong. Try again, or call (555) 214-7700.");
        setStatus("error");
        return;
      }
      window.dataLayer?.push({ event: "generate_lead", form_type: formType });
      setStatus("sent");
      form.reset();
    } catch {
      setError("Your connection dropped before the form was sent. Check your internet and try again.");
      setStatus("error");
    }
  }

  const dark = tone === "dark";

  return (
    <div className={clsx("relative", className)}>
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start gap-4 py-6"
            role="status"
            aria-live="polite"
          >
            <motion.span
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
              className="grid h-14 w-14 place-items-center rounded-full bg-sage text-white"
            >
              <Check className="h-7 w-7" strokeWidth={3} />
            </motion.span>
            <h3 className={clsx("font-display text-2xl font-semibold", dark ? "text-paper" : "text-ink")}>{successTitle}</h3>
            <p className={clsx("max-w-md", dark ? "text-paper/80" : "text-ink-soft")}>{successBody}</p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className={clsx("text-sm font-semibold underline underline-offset-4", dark ? "text-marigold" : "text-ink")}
            >
              Send another
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={onSubmit}
            noValidate={false}
            className={clsx("grid grid-cols-2", compact ? "gap-3" : "gap-4")}
          >
            {/* Honeypot — hidden from people, tempting for bots */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor={`${uid}-cw`}>Company website</label>
              <input id={`${uid}-cw`} name="company_website" tabIndex={-1} autoComplete="off" />
            </div>

            {fields.map((f) => {
              const id = `${uid}-${f.name}`;
              const err = fieldErrors[f.name];
              const common = {
                id,
                name: f.name,
                required: f.required,
                placeholder: f.placeholder,
                autoComplete: f.autoComplete,
                defaultValue: f.defaultValue,
                "aria-invalid": err ? true : undefined,
                "aria-describedby": err ? `${id}-err` : undefined,
                className: "field",
              };
              return (
                <div key={f.name} className={f.half ? "col-span-2 sm:col-span-1" : "col-span-2"}>
                  <label htmlFor={id} className={clsx("label", dark && "!text-paper/80")}>
                    {f.label}
                    {!f.required && <span className="font-normal opacity-60"> (optional)</span>}
                  </label>
                  {f.type === "select" ? (
                    <select {...common} defaultValue={f.defaultValue ?? ""}>
                      <option value="" disabled>
                        Choose one
                      </option>
                      {f.options?.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  ) : f.type === "textarea" ? (
                    <textarea {...common} rows={f.rows ?? 4} />
                  ) : (
                    <input {...common} type={f.type ?? "text"} />
                  )}
                  {err && (
                    <p id={`${id}-err`} className="mt-1.5 text-sm font-medium text-orange-700">
                      {err}
                    </p>
                  )}
                </div>
              );
            })}

            <div className="col-span-2 mt-1 flex flex-col gap-3">
              <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full disabled:opacity-70">
                {status === "sending" ? (
                  <>
                    <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden /> Sending…
                  </>
                ) : (
                  submitLabel
                )}
              </button>
              {status === "error" && error && (
                <p role="alert" className={clsx("rounded-xl px-4 py-3 text-sm font-medium", dark ? "bg-paper/10 text-paper" : "bg-blush text-ink")}>
                  {error}
                </p>
              )}
              {note && <div className={clsx("text-sm", dark ? "text-paper/65" : "text-ink-muted")}>{note}</div>}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
