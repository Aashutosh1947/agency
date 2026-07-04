"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";

const serviceOptions = [
  "Website Development",
  "E-commerce Development",
  "Digital Marketing",
  "Social Media Management",
  "Branding & Creative Design",
  "Business Automation",
  "Other"
];

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-white/10 bg-white/[0.045] p-5 shadow-card backdrop-blur sm:p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="form-label">
          Name
          <input className="form-field" name="name" type="text" required placeholder="Your name" />
        </label>
        <label className="form-label">
          Email
          <input className="form-field" name="email" type="email" required placeholder="you@company.com" />
        </label>
        <label className="form-label">
          Phone / WhatsApp
          <input className="form-field" name="phone" type="tel" placeholder="+1 000 000 0000" />
        </label>
        <label className="form-label">
          Company / Business Name
          <input className="form-field" name="company" type="text" placeholder="Your business" />
        </label>
        <label className="form-label sm:col-span-2">
          Service Required
          <select className="form-field" name="service" defaultValue="" required>
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="form-label sm:col-span-2">
          Message / Project Details
          <textarea
            className="form-field min-h-36 resize-y"
            name="message"
            required
            placeholder="Tell us what you want to build, improve, or automate."
          />
        </label>
      </div>
      <button
        type="submit"
        className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-nox-gradient px-5 py-3 text-sm font-bold text-ink shadow-glow transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-cyan focus:ring-offset-2 focus:ring-offset-ink sm:w-auto"
      >
        Submit Project Enquiry
        <Send className="ml-2 h-4 w-4" />
      </button>
      {sent && (
        <p className="mt-4 rounded-lg border border-mint/25 bg-mint/10 px-4 py-3 text-sm font-medium text-mint">
          Thank you. Your enquiry is ready for Noxiqo&apos;s future API integration.
        </p>
      )}
    </form>
  );
}
