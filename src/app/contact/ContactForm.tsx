"use client";

import { useState } from "react";

type Status = "idle" | "success" | "error";

const ENQUIRY_TYPES = [
  "General Enquiry",
  "Membership",
  "Events",
  "Sponsorship / Partnership",
  "Media / Press",
  "Other",
];

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [values, setValues] = useState({
    name: "",
    email: "",
    enquiry: "",
    message: "",
  });

  const set =
    (field: string) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) =>
      setValues((v) => ({ ...v, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // UI-only: no backend. In production, integrate with Resend, Formspree, or similar.
    setStatus("success");
  };

  if (status === "success") {
    return (
      <div className="bg-cream-100 border border-ink-100 p-10 text-center">
        <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center mx-auto mb-5">
          <svg
            className="w-5 h-5 text-gold-600"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path
              d="M4 10l4 4 8-8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 className="font-serif text-2xl text-navy-900 font-light mb-2">
          Message received
        </h3>
        <p className="text-ink-500 text-sm font-light">
          Thank you for reaching out. We typically respond within 48 hours
          during term time.
        </p>
        <button
          onClick={() => {
            setStatus("idle");
            setValues({ name: "", email: "", enquiry: "", message: "" });
          }}
          className="mt-6 text-[0.65rem] font-sans font-semibold tracking-widest uppercase text-navy-900 border-b border-navy-900 pb-0.5 hover:text-gold-600 hover:border-gold-600 transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full bg-white border border-ink-200 px-4 py-3 font-sans text-sm text-ink-900 placeholder-ink-300 focus:outline-none focus:border-navy-900 transition-colors duration-150 font-light";
  const labelClass =
    "block font-sans text-[0.65rem] font-semibold tracking-widest uppercase text-ink-500 mb-2";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={set("name")}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={set("email")}
            placeholder="your@email.com"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="enquiry" className={labelClass}>
          Enquiry Type *
        </label>
        <select
          id="enquiry"
          name="enquiry"
          required
          value={values.enquiry}
          onChange={set("enquiry")}
          className={`${inputClass} appearance-none cursor-pointer`}
        >
          <option value="" disabled>
            Select an enquiry type
          </option>
          {ENQUIRY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={values.message}
          onChange={set("message")}
          placeholder="How can we help you?"
          className={`${inputClass} resize-none`}
        />
      </div>

      <p className="text-ink-400 text-xs font-light">
        * Required fields. This form is UI-only, your message will be sent via
        email.
      </p>

      <button
        type="submit"
        className="group w-full inline-flex items-center justify-center gap-2 bg-navy-900 text-white font-sans text-xs font-semibold tracking-widest uppercase py-4 hover:bg-navy-800 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
      >
        Send Message
        <svg
          className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-1"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M1 6h10M7 2l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </form>
  );
}
