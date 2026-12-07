"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { CountUp, fadeUp, Reveal, ScrollHeading, ScrollText, SideIn, stagger, viewProps } from "./motion-bits";

const values = [
  { name: "Creativity", line: "We challenge conventional thinking and create distinctive ideas." },
  { name: "Excellence", line: "We pursue quality in every strategy, detail and execution." },
  { name: "Innovation", line: "We embrace new thinking, technology and possibilities." },
  { name: "Integrity", line: "We build relationships through transparency and accountability." },
  { name: "Collaboration", line: "We believe the best ideas emerge through shared thinking." },
  { name: "Impact", line: "We measure success by the value and difference we create." },
];

const facts = [
  { value: 4, label: "Practices across brand, experiential, media and digital" },
  { value: 5, label: "Steps from insight to impact" },
  { value: 8, label: "Industries we create relevance in" },
  { value: 6, label: "Values that guide the work" },
];

export function About() {
  const reduce = useReducedMotion();
  const photoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ["start end", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const panelY = useTransform(scrollYProgress, [0, 1], ["-10%", "12%"]);

  return (
    <section id="about" className="overflow-hidden bg-white py-16 sm:py-24">
      <div className="mx-auto w-full max-w-[1180px] px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-6">
            <ScrollText as="p" className="text-2xl font-medium text-brand">Who we are</ScrollText>
            <ScrollHeading
              className="mt-4 text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.05] font-medium tracking-[-0.03em] text-brand-ink"
              style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}
            >
              We are in the business of making brands matter.
            </ScrollHeading>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <ScrollText>
                RareEdge Communications is an integrated advertising and brand communication agency helping businesses build distinctive identities, connect meaningfully with audiences and create lasting market relevance.
              </ScrollText>
              <ScrollText>
                We combine strategic thinking, creative storytelling, media intelligence, digital innovation and experiential marketing to develop communication that moves brands beyond visibility into meaningful engagement.
              </ScrollText>
            </div>
            <a href="#vision" className="mt-8 inline-flex text-sm font-medium text-brand-ink transition hover:text-brand">
              About RareEdge <span aria-hidden>→</span>
            </a>
          </Reveal>

          <Reveal className="relative lg:col-span-5 lg:col-start-8" delay={0.12}>
            <motion.div className="absolute -bottom-4 -left-4 h-[86%] w-[86%] rounded-[28px] bg-brand-lilac/45 sm:-bottom-6 sm:-left-6" style={reduce ? undefined : { y: panelY }} aria-hidden />
            <div ref={photoRef} className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-line">
              <motion.div className="absolute inset-0" style={reduce ? undefined : { y: photoY }}>
                <Image
                  src="/images/bright-team.jpg"
                  alt="The team reviewing a campaign"
                  fill
                  className="object-cover scale-110"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              </motion.div>
            </div>
          </Reveal>
        </div>

        <motion.div className="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4" {...viewProps(reduce)} variants={stagger}>
          {facts.map((fact) => (
            <motion.div key={fact.label} variants={fadeUp}>
              <p className="text-[2rem] font-semibold text-brand-ink">
                <CountUp to={fact.value} />
              </p>
              <p className="mt-2 max-w-[16rem] text-sm leading-6 text-muted">{fact.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="mx-auto mt-16 w-full max-w-[1180px] px-6">
        <div className="grid gap-4 lg:grid-cols-2">
          <SideIn from="left" className="bg-[#f7f1f5] p-7 sm:p-9">
            <p className="flex items-center gap-3 text-[clamp(1.8rem,3vw,2.6rem)] font-medium tracking-[-0.03em] text-brand" style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}>
              <BulbIcon />
              Philosophy
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Every brand has a story, but not every brand knows how to tell it. We start with what makes a brand different, what its audience values, and what the market makes possible. Those insights become ideas, experiences and communication that inspire attention, build relationships and influence decisions.
            </p>
          </SideIn>
          <SideIn from="right" className="bg-brand-lilac/40 p-7 sm:p-9">
            <p className="flex items-center gap-3 text-[clamp(1.8rem,3vw,2.6rem)] font-medium tracking-[-0.03em] text-brand-ink" style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}>
              <SealIcon />
              Promise
            </p>
            <p className="mt-4 text-base leading-relaxed text-brand-ink/80">
              To help brands discover their edge, communicate their value and create meaningful connections that translate into business growth. Successful brands are not simply seen. They are experienced, remembered, trusted and chosen.
            </p>
          </SideIn>
        </div>

        <div id="vision" className="mt-4 grid gap-4 lg:grid-cols-2">
          <SideIn from="left" className="bg-[#1c0d1a] p-7 text-white sm:p-9">
            <p className="flex items-center gap-3 text-[clamp(1.8rem,3vw,2.6rem)] font-medium tracking-[-0.03em] text-brand-lilac" style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}>
              <EyeIcon />
              Vision
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              To become a leading integrated brand communication agency recognised for transforming brands through strategic creativity, innovation and impactful audience engagement.
            </p>
          </SideIn>
          <SideIn from="right" className="border border-brand-ink/15 p-7 sm:p-9">
            <p className="flex items-center gap-3 text-[clamp(1.8rem,3vw,2.6rem)] font-medium tracking-[-0.03em] text-brand" style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}>
              <TargetIcon />
              Mission
            </p>
            <p className="mt-4 text-base leading-relaxed text-brand-ink">
              To empower businesses and organisations with intelligent brand communication solutions that build relevance, inspire engagement and deliver measurable results.
            </p>
          </SideIn>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => (
            <SideIn
              key={value.name}
              as="li"
              from={index % 2 === 0 ? "left" : "right"}
              className="bg-[#f7f1f5] p-6 transition-colors duration-300 hover:bg-brand-lilac"
            >
              <span className="text-[1.7rem] leading-none font-medium tracking-[-0.03em] text-brand-ink italic" style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}>{value.name}</span>
              <span className="mt-3 block text-sm leading-6 text-brand-ink/75">{value.line}</span>
            </SideIn>
          ))}
        </ul>
      </div>
    </section>
  );
}

function BulbIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 18h6M10 21h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 3a6 6 0 0 0-3.4 10.9c.4.3.6.8.7 1.3h5.4c.1-.5.3-1 .7-1.3A6 6 0 0 0 12 3Z" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function SealIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
      <path d="m8.5 12.2 2.2 2.2 4.8-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M2.5 12S6.2 6.5 12 6.5 21.5 12 21.5 12 17.8 17.5 12 17.5 2.5 12 2.5 12Z" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function TargetIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </svg>
  );
}
