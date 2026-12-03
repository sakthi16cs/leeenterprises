"use client";

import { useActionState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { submitContact, type ContactFormState } from "@/app/(site)/contact/actions";

const initialState: ContactFormState = { status: "idle" };

const inputClass =
  "w-full rounded-xl border-0 bg-mist px-4 py-3.5 text-sm text-navy-900 ring-1 ring-navy-900/10 transition placeholder:text-navy-900/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 aria-[invalid=true]:ring-red-500";

export function ContactForm({
  services,
  submitLabel,
  successMessage,
}: {
  services: string[];
  submitLabel: string;
  successMessage: string;
}) {
  const [state, action, pending] = useActionState(submitContact, initialState);
  const v = state.values ?? {};
  const err = state.errors ?? {};

  return (
    <AnimatePresence mode="wait">
      {state.status === "success" ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-4 rounded-2xl bg-mist px-6 py-16 text-center"
          role="status"
        >
          <span className="grid size-16 place-items-center rounded-full bg-brand-500 text-white shadow-lg shadow-brand-500/30">
            <CheckCircle2 className="size-8" aria-hidden />
          </span>
          <p className="max-w-sm font-display text-lg font-semibold text-navy-900">{successMessage}</p>
        </motion.div>
      ) : (
        <motion.form key="form" action={action} noValidate className="grid gap-5 sm:grid-cols-2" exit={{ opacity: 0 }}>
          <Field label="Your Name" name="name" error={err.name}>
            <input id="name" name="name" autoComplete="name" defaultValue={v.name} aria-invalid={!!err.name} aria-describedby={err.name ? "name-error" : undefined} className={inputClass} placeholder="Full name" />
          </Field>
          <Field label="Phone Number" name="phone" error={err.phone}>
            <input id="phone" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} aria-invalid={!!err.phone} aria-describedby={err.phone ? "phone-error" : undefined} className={inputClass} placeholder="+91 98765 43210" />
          </Field>
          <Field label="Email Address" name="email" error={err.email}>
            <input id="email" name="email" type="email" autoComplete="email" defaultValue={v.email} aria-invalid={!!err.email} aria-describedby={err.email ? "email-error" : undefined} className={inputClass} placeholder="you@company.com" />
          </Field>
          <Field label="Service Required" name="service">
            <select id="service" name="service" defaultValue={v.service ?? ""} className={inputClass}>
              <option value="">Select a service</option>
              {services.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
              <option value="Other">Other</option>
            </select>
          </Field>
          <div className="sm:col-span-2">
            <Field label="Your Message" name="message" error={err.message}>
              <textarea id="message" name="message" rows={5} defaultValue={v.message} aria-invalid={!!err.message} aria-describedby={err.message ? "message-error" : undefined} className={`${inputClass} resize-none`} placeholder="Tell us about your project" />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={pending}
              className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-8 py-4 font-display text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-600 disabled:opacity-70"
            >
              {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Send className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />}
              {submitLabel}
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function Field({ label, name, error, children }: { label: string; name: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-navy-900">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
