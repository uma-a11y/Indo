"use client";

import { useId, useState } from "react";

const inputClass =
  "w-full rounded-md border border-charcoal-800/15 bg-white px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-500 focus:border-brass-500 focus:outline-none focus:ring-2 focus:ring-brass-500/40";

const labelClass = "mb-1.5 block text-xs font-medium text-charcoal-700";

function Field({
  id,
  label,
  required,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required ? <span className="text-brass-600"> *</span> : null}
      </label>
      {children}
    </div>
  );
}

export function ContactForm() {
  const uid = useId();
  const [form, setForm] = useState({
    name: "",
    company: "",
    role: "",
    email: "",
    phone: "",
    message: "",
  });

  const mailtoHref = () => {
    const subject = `Trade Account Request — ${form.company || form.name || "New Inquiry"}`;
    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Role: ${form.role}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      "",
      form.message,
    ].join("\n");

    return `mailto:sales@indoamericanstone.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = mailtoHref();
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${uid}-name`} label="Full Name" required>
          <input
            id={`${uid}-name`}
            name="name"
            required
            autoComplete="name"
            value={form.name}
            onChange={update("name")}
            className={inputClass}
          />
        </Field>
        <Field id={`${uid}-company`} label="Company" required>
          <input
            id={`${uid}-company`}
            name="organization"
            required
            autoComplete="organization"
            value={form.company}
            onChange={update("company")}
            className={inputClass}
          />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={`${uid}-role`} label="Role">
          <input
            id={`${uid}-role`}
            name="role"
            placeholder="Fabricator, Builder, Architect..."
            autoComplete="organization-title"
            value={form.role}
            onChange={update("role")}
            className={inputClass}
          />
        </Field>
        <Field id={`${uid}-email`} label="Email" required>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={update("email")}
            className={inputClass}
          />
        </Field>
      </div>
      <Field id={`${uid}-phone`} label="Phone">
        <input
          id={`${uid}-phone`}
          name="tel"
          type="tel"
          autoComplete="tel"
          value={form.phone}
          onChange={update("phone")}
          className={inputClass}
        />
      </Field>
      <Field id={`${uid}-message`} label="Message">
        <textarea
          id={`${uid}-message`}
          name="message"
          placeholder="Tell us about your business and what you're looking for..."
          rows={5}
          value={form.message}
          onChange={update("message")}
          className={inputClass}
        />
      </Field>
      <button
        type="submit"
        className="inline-flex min-h-11 items-center justify-center rounded-full bg-brass-500 px-6 py-3 text-sm font-medium uppercase tracking-wide text-charcoal-950 transition-colors hover:bg-brass-400"
      >
        Send Request
      </button>
      <p className="text-xs text-charcoal-500">
        Submitting opens your email client with this message addressed to
        sales@indoamericanstone.com.
      </p>
    </form>
  );
}
