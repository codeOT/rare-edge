"use client";

import { useReducedMotion } from "framer-motion";

const lead = ["Brand communication", "Experiential marketing", "Media planning", "Digital marketing"];
const echo = ["Make your brand matter", "Integrated advertising", "Brand storytelling", "Meaningful engagement"];

export function Partners() {
  const reduce = useReducedMotion();
  const practices = [...lead, ...echo];

  return (
    <section aria-label="Practices" className="overflow-hidden bg-brand-ink text-white">
      <style>{`
        @keyframes rare-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes rare-marquee-back {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        .rare-marquee { animation: rare-marquee 32s linear infinite; }
        .rare-marquee-back { animation: rare-marquee-back 38s linear infinite; }
        .rare-ribbon:hover .rare-marquee,
        .rare-ribbon:hover .rare-marquee-back { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .rare-marquee, .rare-marquee-back { animation: none; }
        }
      `}</style>

      <ul className="sr-only">
        {practices.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {reduce ? (
        <ul className="mx-auto flex max-w-[1180px] flex-wrap gap-x-8 gap-y-3 px-6 py-8 text-sm font-semibold">
          {practices.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <div className="rare-ribbon py-6 sm:py-8">
          <Ribbon items={lead} />
          <Ribbon items={echo} reverse outline />
        </div>
      )}
    </section>
  );
}

function Ribbon({
  items,
  reverse = false,
  outline = false,
}: {
  items: string[];
  reverse?: boolean;
  outline?: boolean;
}) {
  return (
    <div
      className="overflow-hidden"
      style={{ maskImage: "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)" }}
    >
      <div className={`flex w-max ${reverse ? "rare-marquee-back" : "rare-marquee"}`} aria-hidden="true">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {items.map((item) => (
              <li key={`${copy}-${item}`} className="flex items-center">
                <span
                  className={`px-6 text-[1.65rem] leading-none font-semibold tracking-tight sm:px-8 sm:text-[2.15rem] ${outline ? "" : "text-white"}`}
                  style={outline ? { WebkitTextStroke: "1.5px #c38eba", color: "transparent" } : undefined}
                >
                  {item}
                </span>
                <span className="inline-block h-2 w-2 rotate-45 bg-brand-lilac" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
