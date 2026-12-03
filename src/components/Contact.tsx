"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Send, Mail, Calendar, CheckCircle2, AlertCircle,
  ArrowUpRight, ShieldCheck, FileText, IndianRupee, ThumbsUp,
} from "lucide-react";
import { BRAND } from "@/data/portfolio";
import { toast } from "sonner";

const BUDGETS = ["Under ₹10k", "₹10k – ₹20k", "₹20k – ₹50k", "₹50k – ₹1L", "₹1L+", "Not Sure Yet – Need Guidance"];
const TYPES = ["Business Website", "Ecommerce Website", "Web Application / Dashboard", "Mobile Application", "AI Integration / Automation", "Custom Software", "Other"];
const TIMELINES = ["Immediately", "Within 2–4 weeks", "Within 1–2 months", "Flexible"];

const TRUST_ITEMS = [
  { icon: <ShieldCheck size={12} strokeWidth={1.7} />, label: "Free Initial Consultation" },
  { icon: <FileText size={12} strokeWidth={1.7} />, label: "Clear Project Scope" },
  { icon: <IndianRupee size={12} strokeWidth={1.7} />, label: "Transparent Pricing" },
  { icon: <ThumbsUp size={12} strokeWidth={1.7} />, label: "No Obligation to Proceed" },
];

const WHATSAPP_CTA_URL = `${BRAND.whatsapp}?text=${encodeURIComponent("Hi, I'm interested in discussing a project with you.")}`;

// Returns the normalized 10-digit number, or null if invalid.
function normalizeIndianPhone(raw: string): string | null {
  let v = raw.replace(/[\s\-]/g, "");
  if (v.startsWith("+91")) v = v.slice(3);
  else if (v.startsWith("91") && v.length === 12) v = v.slice(2);
  if (!/^\d{10}$/.test(v)) return null;
  if (!/^[6-9]/.test(v)) return null;
  if (/^(\d)\1{9}$/.test(v)) return null; // reject all-same-digit (e.g. 9999999999)
  return v;
}

function isValidIndianPhone(raw: string): boolean {
  return normalizeIndianPhone(raw) !== null;
}

type FormState = {
  name: string;
  email: string;
  phone: string;
  company: string;
  budget: string;
  project_type: string;
  timeline: string;
  message: string;
};

const EMPTY_FORM: FormState = {
  name: "", email: "", phone: "", company: "",
  budget: "", project_type: "", timeline: "", message: "",
};

const FIELD_ERRORS_EMPTY = { name: "", email: "", phone: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [apiError, setApiError] = useState("");
  const [fieldErrors, setFieldErrors] = useState(FIELD_ERRORS_EMPTY);

  const clearFieldError = (k: keyof typeof FIELD_ERRORS_EMPTY) =>
    setFieldErrors((prev) => ({ ...prev, [k]: "" }));

  const onChange = (k: keyof FormState) => (e: { target: { value: string } }) => {
    setForm({ ...form, [k]: e.target.value });
    if (k in FIELD_ERRORS_EMPTY) clearFieldError(k as keyof typeof FIELD_ERRORS_EMPTY);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError("");

    const errors = { name: "", email: "", phone: "", message: "" };
    if (!form.name.trim()) errors.name = "Name is required.";
    if (!form.email.trim()) {
      errors.email = "Email is required.";
    } else if (!form.email.includes("@") || !form.email.split("@").pop()!.includes(".")) {
      errors.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim()) {
      errors.phone = "WhatsApp / phone number is required.";
    } else if (!isValidIndianPhone(form.phone)) {
      errors.phone = "Please enter a valid 10-digit Indian mobile number.";
    }
    if (!form.message.trim()) errors.message = "Please tell me about your project.";

    const hasErrors = Object.values(errors).some(Boolean);
    setFieldErrors(errors);
    if (hasErrors) return;

    const normalizedPhone = normalizeIndianPhone(form.phone) as string;
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, phone: normalizedPhone }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.detail || "Something went wrong. Please email me directly.");
      }
      setStatus("success");
      toast.success("Message sent! I'll get back to you within one business day.");
      setForm(EMPTY_FORM);
      setFieldErrors(FIELD_ERRORS_EMPTY);
    } catch (err: any) {
      setStatus("error");
      setApiError(err?.message || "Something went wrong. Please email me directly.");
      toast.error("Could not send message.");
    }
  };

  return (
    <section id="contact" className="relative py-28 md:py-40" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-[10px] mono uppercase tracking-[0.28em] text-zinc-400">Contact</span>
          <h2 className="mt-4 text-4xl md:text-7xl font-medium tighter leading-[0.98] text-white max-w-4xl">
            Let's build something<br />
            <span className="text-gradient-indigo-cyan">amazing together.</span>
          </h2>
          <p className="mt-6 text-lg text-zinc-400 max-w-xl leading-relaxed">
            Websites, mobile apps, business software and AI-powered solutions that help your business grow. Tell me about your goals, and I'll help you find the right solution. Expect a response within one business day, along with clear next steps and a proposed timeline.
          </p>

          {/* Trust indicators */}
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {TRUST_ITEMS.map((item) => (
              <div key={item.label} className="inline-flex items-center gap-1.5 text-zinc-400">
                <span className="text-emerald-400">{item.icon}</span>
                <span className="text-[12px] mono">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form */}
          <form
            onSubmit={submit}
            noValidate
            className="lg:col-span-7 glass rounded-3xl p-6 md:p-10 space-y-5"
            data-testid="contact-form"
          >
            {/* Row 1: Name + Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field label="Name" value={form.name} onChange={onChange("name")} testId="contact-name" required fieldError={fieldErrors.name} />
              <Field label="Email" type="email" value={form.email} onChange={onChange("email")} testId="contact-email" required fieldError={fieldErrors.email} />
            </div>

            {/* Row 2: Phone + Company */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field
                label="WhatsApp / Phone"
                type="tel"
                value={form.phone}
                onChange={onChange("phone")}
                testId="contact-phone"
                placeholder="+91 98XXX XXXXX"
                required
                fieldError={fieldErrors.phone}
              />
              <Field label="Company (optional)" value={form.company} onChange={onChange("company")} testId="contact-company" />
            </div>

            {/* Project Type */}
            <Select
              label="Project type (optional)"
              value={form.project_type}
              onChange={onChange("project_type")}
              options={TYPES}
              testId="contact-project-type"
            />

            {/* Budget + Timeline */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Select
                label="Budget range (optional)"
                value={form.budget}
                onChange={onChange("budget")}
                options={BUDGETS}
                testId="contact-budget"
              />
              <Select
                label="Timeline (optional)"
                value={form.timeline}
                onChange={onChange("timeline")}
                options={TIMELINES}
                testId="contact-timeline"
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="contact-message" className="text-[10px] mono uppercase tracking-[0.24em] text-zinc-400">
                Tell me about your project <span className="text-zinc-500">*</span>
              </label>
              <textarea
                id="contact-message"
                data-testid="contact-message"
                value={form.message}
                onChange={onChange("message")}
                rows={5}
                aria-required
                aria-invalid={!!fieldErrors.message}
                aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                placeholder="What are you building? What's the goal? Any constraints or timeline I should know about?"
                className={`mt-2 w-full bg-white/[0.02] border rounded-xl px-4 py-3 text-white text-[15px] leading-relaxed placeholder:text-zinc-600 focus:outline-none transition-colors ${
                  fieldErrors.message
                    ? "border-red-500/50 focus:border-red-500"
                    : "border-white/[0.1] focus:border-indigo-500"
                }`}
              />
              {fieldErrors.message && (
                <p id="contact-message-error" className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle size={11} strokeWidth={1.8} />
                  {fieldErrors.message}
                </p>
              )}
            </div>

            {apiError && (
              <div className="flex items-center gap-2 text-sm text-red-300" data-testid="contact-error">
                <AlertCircle size={14} strokeWidth={1.7} />
                {apiError}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary text-sm disabled:opacity-60"
                data-testid="contact-submit"
              >
                {status === "loading" ? "Sending…" : "Send message"}
                <Send size={14} strokeWidth={1.8} />
              </button>
              <a href={BRAND.calendly} target="_blank" rel="noreferrer" className="btn-secondary text-sm" data-testid="contact-calendly">
                <Calendar size={14} strokeWidth={1.7} /> Book a 20-min intro
              </a>
              {status === "success" && (
                <div className="inline-flex items-center gap-2 text-sm text-emerald-300" data-testid="contact-success">
                  <CheckCircle2 size={14} strokeWidth={1.8} />
                  Sent — I'll be in touch within one business day.
                </div>
              )}
            </div>

            {/* WhatsApp secondary CTA */}
            <div className="pt-1 border-t border-white/[0.06]">
              <a
                href={WHATSAPP_CTA_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-emerald-400 transition-colors group"
                data-testid="contact-whatsapp-cta"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-500 group-hover:text-emerald-400 transition-colors" />
                Prefer WhatsApp? Let's talk.
                <ArrowUpRight size={12} strokeWidth={1.8} className="opacity-60" />
              </a>
            </div>
          </form>

          {/* Side info */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Calendly — primary */}
            <a
              href={BRAND.calendly}
              target="_blank"
              rel="noreferrer"
              className="glass rounded-2xl p-6 flex flex-col gap-3 hover:border-indigo-400/40 transition-colors group border-indigo-400/20"
              data-testid="contact-side-calendly"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-indigo-500/15 border border-indigo-400/30 grid place-items-center text-indigo-300">
                  <Calendar size={14} strokeWidth={1.7} />
                </div>
                <div>
                  <div className="text-[10px] mono uppercase tracking-[0.24em] text-zinc-400">Fastest way to start</div>
                  <div className="text-white text-[15px] mt-0.5 font-medium">Book a free 20-min call</div>
                </div>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Pick a time that works for you. We'll talk about your project and I'll give you an honest assessment — no sales pitch.
              </p>
              <div className="text-[11px] mono uppercase tracking-[0.24em] text-indigo-300 group-hover:text-indigo-200 transition-colors flex items-center gap-1.5">
                Open Calendly <ArrowUpRight size={11} strokeWidth={1.8} />
              </div>
            </a>

            {/* WhatsApp — prominent */}
            <a
              href={WHATSAPP_CTA_URL}
              target="_blank"
              rel="noreferrer"
              className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-emerald-500/30 transition-colors group"
              data-testid="contact-side-whatsapp"
            >
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 grid place-items-center text-emerald-400 group-hover:text-emerald-300 transition-colors">
                <WhatsAppIcon className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="text-[10px] mono uppercase tracking-[0.24em] text-zinc-400">WhatsApp</div>
                <div className="text-white text-[15px] mt-0.5">Message directly</div>
              </div>
              <ArrowUpRight size={14} strokeWidth={1.6} className="text-zinc-500 group-hover:text-emerald-400 transition-colors" />
            </a>

            <SideCard
              icon={<Mail size={14} strokeWidth={1.7} />}
              label="Email"
              value={BRAND.email}
              href={`mailto:${BRAND.email}`}
              testId="contact-side-email"
            />

            <div className="glass rounded-2xl p-5">
              <div className="text-[10px] mono uppercase tracking-[0.24em] text-zinc-400">Response window</div>
              <div className="mt-1 text-white text-lg font-medium tighter">Within 1 business day</div>
              <div className="mt-4 text-[10px] mono uppercase tracking-[0.24em] text-zinc-400">Availability</div>
              <div className="mt-1 text-white font-medium">{BRAND.location}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  testId,
  required,
  placeholder,
  fieldError,
}: {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  testId: string;
  required?: boolean;
  placeholder?: string;
  fieldError?: string;
}) {
  return (
    <div>
      <label htmlFor={testId} className="text-[10px] mono uppercase tracking-[0.24em] text-zinc-400">
        {label}{required ? " *" : ""}
      </label>
      <input
        id={testId}
        data-testid={testId}
        type={type}
        inputMode={type === "tel" ? "tel" : undefined}
        value={value}
        onChange={onChange}
        aria-required={required}
        aria-invalid={!!fieldError}
        aria-describedby={fieldError ? `${testId}-error` : undefined}
        placeholder={placeholder}
        className={`mt-2 w-full bg-white/[0.02] border rounded-xl px-4 py-3 text-white text-[15px] placeholder:text-zinc-600 focus:outline-none transition-colors ${
          fieldError
            ? "border-red-500/50 focus:border-red-500"
            : "border-white/[0.1] focus:border-indigo-500"
        }`}
      />
      {fieldError && (
        <p id={`${testId}-error`} className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
          <AlertCircle size={11} strokeWidth={1.8} />
          {fieldError}
        </p>
      )}
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
  testId,
}: {
  label: string;
  value: string;
  onChange: (e: { target: { value: string } }) => void;
  options: string[];
  testId: string;
}) {
  const labelId = `${testId}-label`;
  return (
    <div>
      <span id={labelId} className="text-[10px] mono uppercase tracking-[0.24em] text-zinc-400">{label}</span>
      <div role="group" aria-labelledby={labelId} className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            type="button"
            key={o}
            onClick={() => onChange({ target: { value: value === o ? "" : o } })}
            aria-pressed={value === o}
            data-testid={`${testId}-${o.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            className={`text-xs mono px-3 py-1.5 rounded-full border transition-colors ${
              value === o
                ? "border-indigo-400 text-white bg-indigo-500/15"
                : "border-white/[0.1] text-zinc-400 hover:text-white hover:border-white/[0.2]"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

function SideCard({
  icon,
  label,
  value,
  href,
  testId,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  testId: string;
}) {
  return (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-white/[0.2] transition-colors group"
      data-testid={testId}
    >
      <div className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.08] grid place-items-center text-indigo-300 group-hover:text-cyan-300 transition-colors">
        {icon}
      </div>
      <div className="flex-1">
        <div className="text-[10px] mono uppercase tracking-[0.24em] text-zinc-400">{label}</div>
        <div className="text-white text-[15px] mt-0.5">{value}</div>
      </div>
    </a>
  );
}
