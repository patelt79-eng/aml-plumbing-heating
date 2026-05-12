"use client";

import { useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

const services = [
  "Boiler Repair",
  "Boiler Installation",
  "Central Heating",
  "Gas Safety Certificate",
  "Emergency Callout",
  "Plumbing Repair",
  "Service Plan",
  "Other",
];

export default function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    postcode: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("submitting");
    try {
      const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setState("success");
        setForm({ name: "", phone: "", postcode: "", service: "", message: "" });
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  };

  if (state === "success") {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#16a34a"
          strokeWidth={2}
          width={40}
          height={40}
          className="mx-auto mb-4"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3
          className="font-bold text-xl text-dark mb-2"
          style={{ fontFamily: "var(--font-barlow)" }}
        >
          Message Sent
        </h3>
        <p className="text-muted text-sm">
          Thanks — we&apos;ll get back to you shortly. For urgent work, call{" "}
          <a href="tel:02476013917" className="text-brand font-semibold hover:underline">
            02476 013917
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-dark mb-1.5">
          Full Name <span className="text-brand" aria-hidden="true">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your name"
          className="w-full border border-gray-200 rounded px-4 py-3 text-sm text-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-shadow duration-150"
          style={{ minHeight: "48px" }}
        />
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block text-sm font-semibold text-dark mb-1.5">
          Phone Number <span className="text-brand" aria-hidden="true">*</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="e.g. 07700 900000"
          className="w-full border border-gray-200 rounded px-4 py-3 text-sm text-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-shadow duration-150"
          style={{ minHeight: "48px" }}
        />
      </div>

      {/* Postcode */}
      <div>
        <label htmlFor="postcode" className="block text-sm font-semibold text-dark mb-1.5">
          Postcode <span className="text-brand" aria-hidden="true">*</span>
        </label>
        <input
          id="postcode"
          name="postcode"
          type="text"
          required
          autoComplete="postal-code"
          value={form.postcode}
          onChange={handleChange}
          placeholder="e.g. CV6 4AB"
          className="w-full border border-gray-200 rounded px-4 py-3 text-sm text-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-shadow duration-150"
          style={{ minHeight: "48px" }}
        />
      </div>

      {/* Service */}
      <div>
        <label htmlFor="service" className="block text-sm font-semibold text-dark mb-1.5">
          Service Needed <span className="text-brand" aria-hidden="true">*</span>
        </label>
        <select
          id="service"
          name="service"
          required
          value={form.service}
          onChange={handleChange}
          className="w-full border border-gray-200 rounded px-4 py-3 text-sm text-dark focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-shadow duration-150 cursor-pointer bg-white"
          style={{ minHeight: "48px" }}
        >
          <option value="" disabled>
            Select a service
          </option>
          {services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-dark mb-1.5">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us a bit about the job..."
          className="w-full border border-gray-200 rounded px-4 py-3 text-sm text-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-shadow duration-150 resize-y"
        />
      </div>

      {state === "error" && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded px-4 py-3" role="alert">
          Something went wrong. Please try again or call{" "}
          <a href="tel:02476013917" className="underline font-semibold">
            02476 013917
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={state === "submitting"}
        className="w-full bg-brand text-white font-bold py-4 rounded hover:bg-brand-hover transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed text-base cursor-pointer"
        style={{ fontFamily: "var(--font-barlow)", minHeight: "52px" }}
      >
        {state === "submitting" ? "Sending..." : "Send Enquiry"}
      </button>

      <p className="text-xs text-muted text-center">
        For emergencies, call{" "}
        <a href="tel:02476013917" className="text-brand font-semibold hover:underline">
          02476 013917
        </a>{" "}
        directly.
      </p>
    </form>
  );
}
