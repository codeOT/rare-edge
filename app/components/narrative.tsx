"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ScrollHeading, ScrollText, SideIn } from "./motion-bits";

const steps = [
  { name: "Discover", line: "We immerse ourselves in the brand, its objectives, audience, competitors and market opportunities." },
  { name: "Strategise", line: "We turn insights into communication objectives, positioning, audience strategy and a campaign roadmap." },
  { name: "Create", line: "We develop the concept, the narrative and the platform that distinguish the brand." },
  { name: "Connect", line: "We use the right mix of media, digital channels and experiential platforms to reach the audience." },
  { name: "Measure", line: "We monitor performance, measure outcomes and optimise so the work delivers value." },
];

const reasons = [
  { name: "Strategic creativity", line: "Business intelligence and creative thinking, so ideas are compelling and commercially relevant." },
  { name: "Integrated thinking", line: "Brand strategy, media, experiential marketing and digital communication under one vision." },
  { name: "Audience-centred", line: "People sit at the centre. Communication follows their behaviours, motivations and experiences." },
  { name: "Execution excellence", line: "From the first concept to the final execution: quality, consistency and attention to detail." },
  { name: "Results-driven", line: "Creative ambition aligned with measurable objectives, so the work contributes to growth." },
];

const industries = [
  "FMCG & consumer goods",
  "Banking & financial services",
  "Telecommunications & technology",
  "Real estate & infrastructure",
  "Automotive & mobility",
  "Hospitality & lifestyle",
  "Healthcare & pharmaceuticals",
  "Industrial & manufacturing",
];

const insights = [
  "Why being visible is no longer enough for brands.",
  "The psychology behind consumer brand loyalty in Nigeria.",
  "Experiential marketing: turning consumers into brand advocates.",
  "Why every brand needs an integrated communication strategy.",
  "The changing face of outdoor advertising in Nigeria.",
  "From likes to loyalty: rethinking social media marketing.",
];

const display = { fontFamily: "var(--font-fraunces), Georgia, serif" };

export function Narrative() {
  const reduce = useReducedMotion();
  const approachRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: approachRef,
    offset: ["start end", "end start"],
  });
  const railY = useTransform(scrollYProgress, [0, 1], [56, -36]);

  return (
    <>
      <style>{`
        .approach-rail { scrollbar-width: thin; scrollbar-color: #c38eba transparent; }
        .approach-rail::-webkit-scrollbar { height: 8px; }
        .approach-rail::-webkit-scrollbar-thumb { background: #c38eba; border-radius: 99px; }
        @media (max-width: 767px) {
          .approach-rail { scrollbar-width: none; }
          .approach-rail::-webkit-scrollbar { display: none; }
        }
      `}</style>

      <section id="approach" ref={approachRef} className="overflow-hidden bg-[#f7f1f5] py-20 sm:py-28">
        <div className="mx-auto w-full max-w-[1180px] px-6">
          <p className="text-sm font-medium tracking-wide text-brand">Our approach</p>
          <ScrollHeading className="mt-4 max-w-3xl text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.92] font-medium tracking-[-0.04em]" style={display}>
            From insight to <span className="text-brand italic">impact.</span>
          </ScrollHeading>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            Every campaign begins with a clear understanding of the brand, its audience and the business challenge it needs to solve.
          </p>
        </div>
        <motion.div className="approach-rail mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:px-[max(1.5rem,calc((100%-1180px)/2+1.5rem))]" style={reduce ? undefined : { y: railY }}>
          {steps.map((step, index) => (
            <SideIn
              key={step.name}
              as="article"
              from={index % 2 === 0 ? "left" : "right"}
              className="group flex min-h-[340px] w-[min(82vw,340px)] shrink-0 snap-start flex-col justify-between bg-white p-6 transition-colors duration-300 hover:bg-[#1c0d1a] hover:text-white"
            >
              <span className="text-[4.5rem] leading-none font-medium text-brand italic" style={display}>
                0{index + 1}
              </span>
              <div>
                <ScrollText as="h3" distance={36} className="text-[2rem] leading-none font-medium" style={display}>{step.name}</ScrollText>
                <ScrollText className="mt-3 text-sm leading-6 text-muted group-hover:text-white/75">{step.line}</ScrollText>
              </div>
            </SideIn>
          ))}
        </motion.div>
      </section>

      <section id="why" className="overflow-hidden bg-[#1c0d1a] py-20 text-white sm:py-28">
        <div className="mx-auto w-full max-w-[1180px] px-6">
          <p className="text-sm font-medium text-brand-lilac">Why RareEdge</p>
          <ScrollHeading className="mt-4 max-w-4xl text-[clamp(2.8rem,6.5vw,5.6rem)] leading-[0.92] font-medium tracking-[-0.04em] italic" style={display}>
            Ordinary communication is not enough.
          </ScrollHeading>
          <div className="mt-14 grid gap-4 md:grid-cols-6">
            {reasons.map((reason, index) => (
              <SideIn
                key={reason.name}
                as="article"
                from={index % 2 === 0 ? "left" : "right"}
                className={`group flex flex-col border border-white/15 p-6 transition-colors duration-300 hover:border-brand-lilac hover:bg-brand-lilac hover:text-brand-ink ${index === 0 ? "md:col-span-4 md:p-8" : "md:col-span-2"}`}
              >
                <span className="text-3xl font-medium text-brand-lilac italic group-hover:text-brand-ink" style={display}>
                  0{index + 1}
                </span>
                <div className="mt-8">
                  <ScrollText as="h3" distance={48} className={`font-medium leading-tight ${index === 0 ? "text-[clamp(1.8rem,3vw,2.8rem)]" : "text-2xl"}`} style={display}>
                    {reason.name}
                  </ScrollText>
                  <ScrollText className="mt-3 text-sm leading-6 text-white/70 group-hover:text-brand-ink/80">{reason.line}</ScrollText>
                </div>
              </SideIn>
            ))}
          </div>
        </div>
      </section>

      <section id="industries" className="overflow-hidden bg-white py-20 sm:py-28">
        <div className="mx-auto w-full max-w-[1180px] px-6">
          <p className="text-sm font-medium text-brand">Industries</p>
          <ScrollHeading className="mt-4 max-w-3xl text-[clamp(2.6rem,5.5vw,4.6rem)] leading-[0.95] font-medium tracking-[-0.04em]" style={display}>
            Creating relevance <span className="text-brand italic">across</span> industries.
          </ScrollHeading>
          <ul className="mt-12 border-t border-brand-ink/15">
            {industries.map((industry, index) => (
              <SideIn
                key={industry}
                as="li"
                from={index % 2 === 0 ? "left" : "right"}
                className="group flex items-baseline justify-between gap-6 border-b border-brand-ink/15 py-5 transition-colors duration-300 hover:bg-[#f7f1f5] sm:px-3"
              >
                  <ScrollText
                    as="span"
                    distance={28}
                    className={`text-[clamp(1.7rem,3.6vw,3.2rem)] leading-none font-medium tracking-[-0.03em] ${index % 2 === 1 ? "text-brand italic" : "text-brand-ink"}`}
                    style={display}
                  >
                    {industry}
                  </ScrollText>
                  <span className="shrink-0 text-sm font-medium text-brand">0{index + 1}</span>
              </SideIn>
            ))}
          </ul>
        </div>
      </section>

      <section id="insights" className="overflow-hidden bg-brand-ink py-20 text-white sm:py-28">
        <div className="mx-auto w-full max-w-[1180px] px-6">
          <p className="text-sm font-medium text-brand-lilac">Insights and ideas</p>
          <ScrollHeading className="mt-4 max-w-3xl text-[clamp(2.6rem,5.5vw,4.6rem)] leading-[0.95] font-medium tracking-[-0.04em] italic" style={display}>
            Conversations shaping the future of brands.
          </ScrollHeading>
          <div className="mt-12 border-t border-white/15">
            <SideIn
              from="left"
              className="border-b border-white/15 py-8 text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.15] font-medium tracking-[-0.03em] italic"
              style={display}
            >
              <span className="mr-4 text-brand-lilac not-italic">01</span>
              {insights[0]}
            </SideIn>
            <ul className="grid md:grid-cols-2">
              {insights.slice(1).map((line, index) => (
                <SideIn
                  key={line}
                  as="li"
                  from={index % 2 === 0 ? "left" : "right"}
                  className="border-b border-white/15 py-6 md:px-6 md:odd:pl-0 md:even:border-l md:even:pr-0"
                >
                  <span className="text-sm font-medium text-brand-lilac">0{index + 2}</span>
                  <p className="mt-2 text-[clamp(1.15rem,1.6vw,1.45rem)] leading-snug font-medium" style={display}>{line}</p>
                </SideIn>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
