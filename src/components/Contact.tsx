"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MessageCircle, Calendar, CheckCircle2, AlertCircle } from "lucide-react";
import { BRAND } from "@/data/portfolio";
import { toast } from "sonner";

const BUDGETS = ["Under $500", "$500 – $2k", "$2k – $10k", "$10k – $50k", "$50k+"];
const TYPES = ["Website", "Mobile App", "AI Project", "Business Software", "Cloud Migration", "SaaS Platform", "Other"];
const TIMELINES = ["ASAP", "2–4 weeks", "1–3 months", "3+ months", "Flexible"];

type FormState = {
  name: string;
  email: string;
  company: string;
  budget: string;
  project_type: string;
  timeline: string;
  message: string;
};

const EMPTY_FORM: FormState = { name: "", email: "", company: "", budget: "", project_type: "", timeline: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const onChange = (k: keyof FormState) => (e: { target: { value: string } }) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in your name, email, and a short message.");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.detail || "Something went wrong. Please email me directly.");
      }
      setStatus("success");
      toast.success("Message sent. I'll reply within one business day.");
      setForm(EMPTY_FORM);
    } catch (err: any) {
      setStatus("error");
      setError(err?.message || "Something went wrong. Please email me directly.");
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
          <p className="mt-6 text-lg text-zinc-400 max-w-xl">
            Website, mobile app, business software, AI product or full SaaS platform — tell me what you're building. I respond within one business day, usually with a written scope and a proposed timeline.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form */}
          <form
            onSubmit={submit}
            noValidate
            className="lg:col-span-7 glass rounded-3xl p-6 md:p-10 space-y-5"
            data-testid="contact-form"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Field label="Name" value={form.name} onChange={onChange("name")} testId="contact-name" required />
              <Field label="Email" type="email" value={form.email} onChange={onChange("email")} testId="contact-email" required />
              <Field label="Company (optional)" value={form.company} onChange={onChange("company")} testId="contact-company" />
              <Select
                label="Project type"
                value={form.project_type}
                onChange={onChange("project_type")}
                options={TYPES}
                testId="contact-project-type"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Select
                label="Budget range"
                value={form.budget}
                onChange={onChange("budget")}
                options={BUDGETS}
                testId="contact-budget"
              />
              <Select
                label="Timeline"
                value={form.timeline}
                onChange={onChange("timeline")}
                options={TIMELINES}
                testId="contact-timeline"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="text-[10px] mono uppercase tracking-[0.24em] text-zinc-400">
                Tell me about your project
              </label>
              <textarea
                id="contact-message"
                data-testid="contact-message"
                value={form.message}
                onChange={onChange("message")}
                rows={5}
                aria-required
                placeholder="What are you building? What's the goal? Any constraints or timeline I should know about?"
                className="mt-2 w-full bg-white/[0.02] border border-white/[0.1] rounded-xl px-4 py-3 text-white text-[15px] leading-relaxed placeholder:text-zinc-600 focus:border-indigo-500 transition-colors"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-sm text-red-300" data-testid="contact-error">
                <AlertCircle size={14} strokeWidth={1.7} />
                {error}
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
                <Calendar size={14} strokeWidth={1.7} /> Book a 30-min intro
              </a>
              {status === "success" && (
                <div className="inline-flex items-center gap-2 text-sm text-emerald-300" data-testid="contact-success">
                  <CheckCircle2 size={14} strokeWidth={1.8} /> Sent — talk soon.
                </div>
              )}
            </div>
          </form>

          {/* Side info */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <SideCard
              icon={<Mail size={14} strokeWidth={1.7} />}
              label="Email"
              value={BRAND.email}
              href={`mailto:${BRAND.email}`}
              testId="contact-side-email"
            />
            <SideCard
              icon={<MessageCircle size={14} strokeWidth={1.7} />}
              label="WhatsApp"
              value="Message directly"
              href={BRAND.whatsapp}
              testId="contact-side-whatsapp"
            />

            <div className="glass rounded-2xl p-5 mt-2">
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

function Field({
  label,
  value,
  onChange,
  type = "text",
  testId,
  required,
}: {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  testId: string;
  required?: boolean;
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
        value={value}
        onChange={onChange}
        aria-required={required}
        className="mt-2 w-full bg-white/[0.02] border border-white/[0.1] rounded-xl px-4 py-3 text-white text-[15px] placeholder:text-zinc-600 focus:border-indigo-500 transition-colors"
      />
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
