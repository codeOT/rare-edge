"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ScrollHeading, ScrollText, SideIn } from "./motion-bits";
import { FormEvent, useEffect, useRef, useState } from "react";

const services = [
  "Brand communication & strategy",
  "Experiential marketing",
  "Media planning & advertising",
  "Digital marketing & communication",
];

const empty = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

export function ContactForm() {
  const [fields, setFields] = useState(empty);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onBrief = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      setFields((current) => ({ ...current, service: detail }));
      setSent(false);
      setError("");
    };
    window.addEventListener("brief", onBrief);
    return () => window.removeEventListener("brief", onBrief);
  }, []);

  function update(key: keyof typeof empty, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    setSent(false);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = fields.name.trim();
    const company = fields.company.trim();
    const email = fields.email.trim();
    const phone = fields.phone.trim();
    const service = fields.service.trim();
    const message = fields.message.trim();

    if (!name || !email || !message) {
      setError("Add your name, email, and a short note about the project.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email so we can reply.");
      return;
    }

    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company || "—"}\nEmail: ${email}\nPhone: ${phone || "—"}\nService: ${service || "Not specified"}\n\n${message}`,
    );
    window.location.href = `mailto:info@rareedge.com?subject=${subject}&body=${body}`;
    setError("");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="border border-brand-ink bg-white p-6 text-brand-ink sm:p-8" noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Full name" value={fields.name} onChange={(value) => update("name", value)} autoComplete="name" />
        <Field id="company" label="Company / organisation" value={fields.company} onChange={(value) => update("company", value)} autoComplete="organization" />
        <Field id="email" label="Email address" type="email" value={fields.email} onChange={(value) => update("email", value)} autoComplete="email" />
        <Field id="phone" label="Phone number" type="tel" value={fields.phone} onChange={(value) => update("phone", value)} autoComplete="tel" />
      </div>
      <div className="mt-6">
        <label htmlFor="service" className="text-sm font-medium text-muted">
          Service required
        </label>
        <select
          id="service"
          name="service"
          value={fields.service}
          onChange={(event) => update("service", event.target.value)}
          className="mt-2 w-full border-b border-[#e4e4e4] bg-transparent py-3 text-base outline-none focus:border-brand"
        >
          <option value="">Select a service</option>
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-6">
        <label htmlFor="message" className="text-sm font-medium text-muted">
          Tell us about your project
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={fields.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder="The brand, the ambition, and what you want to explore."
          className="mt-2 w-full resize-none border-b border-[#e4e4e4] bg-transparent py-3 text-base outline-none placeholder:text-[#c4c4c4] focus:border-brand"
        />
      </div>

      {error && (
        <p className="mt-4 text-sm text-brand" role="alert">
          {error}
        </p>
      )}
      {sent && (
        <p className="mt-4 text-sm text-[#141414]" role="status">
          Your email app should be open with the enquiry. If it didn’t, write to info@rareedge.com.
        </p>
      )}

      <button
        type="submit"
        className="mt-8 inline-flex h-12 items-center rounded-full bg-brand px-6 text-sm font-semibold text-white transition hover:bg-brand-deep"
      >
        Send the enquiry
      </button>
    </form>
  );
}

export function ContactSection() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const wordY = useTransform(scrollYProgress, [0, 1], [72, -90]);

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden bg-[#1c0d1a] py-20 text-white sm:py-28">
      <motion.p
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 left-0 max-w-full text-[clamp(4.5rem,16vw,12rem)] leading-none font-medium tracking-[-0.05em] text-transparent italic select-none"
        style={
          reduce
            ? { fontFamily: "var(--font-fraunces), Georgia, serif", WebkitTextStroke: "1px rgba(195,142,186,0.4)" }
            : { fontFamily: "var(--font-fraunces), Georgia, serif", WebkitTextStroke: "1px rgba(195,142,186,0.4)", y: wordY }
        }
      >
        remarkable.
      </motion.p>
      <div className="relative mx-auto grid w-full max-w-[1180px] gap-12 px-6 pt-16 lg:grid-cols-12 lg:items-start lg:pt-24">
        <SideIn from="left" className="lg:col-span-5">
          <ScrollText as="p" className="text-sm font-medium text-brand-lilac">Let’s work together</ScrollText>
          <ScrollHeading className="mt-4 text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[1.02] font-medium tracking-[-0.03em]" style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}>
            Let’s create something <span className="text-brand-lilac italic">remarkable.</span>
          </ScrollHeading>
          <ScrollText className="mt-5 max-w-[420px] text-base leading-relaxed text-white/75">
            Tell us about your brand, your ambitions and the opportunities you want to explore. The form opens an email to the team.
          </ScrollText>
          <a href="mailto:info@rareedge.com" className="mt-8 inline-block text-lg font-semibold hover:text-brand">
            info@rareedge.com
          </a>
        </SideIn>
        <SideIn from="right" className="lg:col-span-7">
          <ContactForm />
        </SideIn>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block" htmlFor={id}>
      <span className="text-sm font-medium text-muted">{label}</span>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full border-b border-[#e4e4e4] bg-transparent py-3 text-base outline-none placeholder:text-[#c4c4c4] focus:border-brand"
      />
    </label>
  );
}
