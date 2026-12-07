"use client";

import Image from "next/image";
import { ParallaxMedia, ScrollHeading, ScrollText, SideIn } from "./motion-bits";

const services = [
  {
    title: "Brand communication & strategy",
    image: "/images/color.jpg",
    copy: "The strategic foundation that gives brands direction, differentiation and a compelling voice.",
    points: [
      "Brand strategy and positioning",
      "Brand identity and development",
      "Corporate communication",
      "Brand storytelling and messaging",
      "Integrated marketing communication",
      "Public relations and reputation management",
      "Campaign strategy and development",
    ],
  },
  {
    title: "Experiential marketing",
    image: "/images/team-2.jpg",
    copy: "Immersive brand experiences that turn audience engagement into memorable moments.",
    points: [
      "Brand activations and product launches",
      "Experiential campaigns",
      "Consumer engagement programmes",
      "Roadshows and market activations",
      "Trade fairs and exhibitions",
      "Corporate events and conferences",
      "Sampling and product demonstrations",
      "Sponsorship and partnership activations",
    ],
  },
  {
    title: "Media planning & advertising",
    image: "/images/work-2.jpg",
    copy: "The right audiences, through intelligent planning, placement and advertising execution.",
    points: [
      "Media strategy and planning",
      "Media buying and placement",
      "Outdoor advertising, OOH and DOOH",
      "Radio and television advertising",
      "Print and publication advertising",
      "Cinema advertising",
      "Media monitoring and campaign reporting",
      "Advertising production and coordination",
    ],
  },
  {
    title: "Digital marketing & communication",
    image: "/images/bright-team.jpg",
    copy: "Creative content, digital strategy and data-driven marketing.",
    points: [
      "Digital marketing strategy",
      "Social media management",
      "Content development and storytelling",
      "Digital advertising and paid media",
      "Influencer and creator marketing",
      "Website design and development",
      "Search engine optimisation",
      "Email marketing and automation",
      "Online reputation management",
      "Digital campaign analytics",
    ],
  },
];

const display = { fontFamily: "var(--font-fraunces), Georgia, serif" };

export function Services() {
  return (
    <section id="services" className="overflow-hidden bg-[#1c0d1a] py-20 text-white sm:py-28">
      <div className="mx-auto w-full max-w-[1180px] px-6">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <ScrollHeading className="text-[clamp(3.2rem,8vw,6.5rem)] leading-[0.88] font-medium tracking-[-0.04em] italic lg:col-span-7" style={display}>
            Our services
          </ScrollHeading>
          <ScrollText className="max-w-md text-base leading-relaxed text-white/70 lg:col-span-5 lg:pb-3">
            Integrated solutions across brand, experiential, media and digital. One creative direction.
          </ScrollText>
        </div>

        <div className="mt-14 border-t border-white/15">
          {services.map((service, index) => {
            const flip = index % 2 === 1;
            return (
            <SideIn
              key={service.title}
              as="article"
              from={index % 2 === 0 ? "left" : "right"}
              className="group grid gap-6 border-b border-white/15 py-8 transition-colors hover:bg-brand-lilac hover:text-brand-ink lg:grid-cols-12 lg:items-center lg:px-4"
            >
              <ScrollText as="p" distance={56} className={`text-[clamp(2.5rem,5vw,4.5rem)] leading-none font-medium tracking-[-0.04em] text-brand-lilac italic group-hover:text-brand-ink lg:col-span-2 ${flip ? "lg:order-3 lg:text-right" : ""}`} style={display}>
                0{index + 1}
              </ScrollText>
              <div className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
                <ScrollText as="h3" distance={52} className="text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.05] font-medium tracking-[-0.03em]" style={display}>
                  {service.title}
                </ScrollText>
                <ScrollText className="mt-3 max-w-xl text-base leading-relaxed text-white/70 group-hover:text-brand-ink/80">{service.copy}</ScrollText>
                <details className="mt-4">
                  <summary className="cursor-pointer text-sm font-medium">What's included</summary>
                  <ul className="mt-3 grid gap-1 sm:grid-cols-2">
                    {service.points.map((point) => (
                      <li key={point} className="text-sm leading-5 text-white/75 group-hover:text-brand-ink/80">
                        {point}
                      </li>
                    ))}
                  </ul>
                </details>
                <a href="#contact" className="mt-4 inline-flex text-sm font-medium">
                  Learn more <span className="ml-1" aria-hidden>→</span>
                </a>
              </div>
              <div className={`relative aspect-[16/10] overflow-hidden rounded-2xl bg-brand-ink lg:col-span-4 ${flip ? "lg:order-1" : ""}`}>
                <ParallaxMedia className="absolute inset-0">
                  <Image src={service.image} alt="" fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 30vw, 100vw" />
                </ParallaxMedia>
              </div>
            </SideIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
