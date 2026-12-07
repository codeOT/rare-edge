"use client";

import Image from "next/image";
import { ParallaxMedia, Reveal, ScrollHeading, ScrollText, SideIn } from "./motion-bits";

const display = { fontFamily: "var(--font-fraunces), Georgia, serif" };

const categories = [
  { title: "Brand strategy & identity", service: "Brand communication & strategy", src: "/images/color.jpg", alt: "Brand color studies on a studio desk", span: "md:col-span-12", ratio: "md:aspect-[16/7] aspect-[4/3]" },
  { title: "Integrated advertising", service: "Brand communication & strategy", src: "/images/meeting.jpg", alt: "Team working through a campaign", span: "md:col-span-5", ratio: "aspect-[4/5]" },
  { title: "Experiential marketing", service: "Experiential marketing", src: "/images/team-2.jpg", alt: "Team celebrating a launch", span: "md:col-span-7", ratio: "aspect-[4/3]" },
  { title: "Media campaigns", service: "Media planning & advertising", src: "/images/work-2.jpg", alt: "Printed layouts and an icon system", span: "md:col-span-7", ratio: "aspect-[4/3]" },
  { title: "Digital & social", service: "Digital marketing & communication", src: "/images/bright-team.jpg", alt: "Creatives reviewing work around a table", span: "md:col-span-5", ratio: "aspect-[4/5]" },
  { title: "Events & launches", service: "Experiential marketing", src: "/images/team-3.jpg", alt: "Workshop with notes on the wall", span: "md:col-span-6", ratio: "aspect-[4/3]" },
  { title: "Corporate communication", service: "Brand communication & strategy", src: "/images/interior.jpg", alt: "A bright studio lounge", span: "md:col-span-6", ratio: "aspect-[4/3]" },
];

export function WorkSection() {
  return (
    <section id="work" className="overflow-hidden bg-[#f7f1f5] py-20 sm:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-6">
        <Reveal>
        <p className="text-sm font-medium text-brand">Our work</p>
        <ScrollHeading className="mt-4 max-w-3xl text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[0.95] font-medium tracking-[-0.04em]" style={display}>
          Ideas brought to life. Brands moved forward.
        </ScrollHeading>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
          Every project is a chance to solve a communication challenge, create a meaningful experience and deliver a measurable outcome.
        </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-12">
          {categories.map((item, index) => (
            <SideIn key={item.title} as="article" from={index % 2 === 0 ? "left" : "right"} className={item.span}>
              <a
                href="#contact"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("brief", { detail: item.service }));
                }}
                className="group block"
              >
                <div className={`relative overflow-hidden bg-brand-ink ${item.ratio}`}>
                  <ParallaxMedia className="absolute inset-0">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  </ParallaxMedia>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1c0d1a]/80 via-[#1c0d1a]/10 to-transparent" />
                  <ScrollText as="h3" fade={false} distance={24} className="absolute right-5 bottom-5 left-5 text-[clamp(1.4rem,2.4vw,2.2rem)] leading-tight font-medium text-white" style={display}>
                    {item.title}
                  </ScrollText>
                </div>
              </a>
            </SideIn>
          ))}
        </div>
      </div>
    </section>
  );
}
