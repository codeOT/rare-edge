"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const marks = ["Brand", "Experiential", "Media", "Digital"];
const rotatingWords = ["brand", "story", "voice", "name"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const typed = useTypedWord(rotatingWords, reduce);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.15]);
  const makeY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const wordY = useTransform(scrollYProgress, [0, 1], [0, -130]);
  const matterY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const matterX = useTransform(scrollYProgress, [0, 1], [0, 18]);

  return (
    <section id="home" ref={ref} className="relative min-h-[100svh] overflow-hidden bg-[#1c0d1a]">
      <style>{`
        @keyframes hero-caret { 0%, 45% { opacity: 1 } 50%, 100% { opacity: 0 } }
        .hero-display { font-family: var(--font-fraunces), "Iowan Old Style", Georgia, serif; }
      `}</style>

      <motion.div className="absolute -inset-y-[10%] inset-x-0" style={reduce ? undefined : { y: photoY, scale: photoScale }}>
        <Image
          src="/images/portrait.jpg"
          alt=""
          fill
          priority
          className="object-cover object-[center_16%] lg:object-[84%_14%]"
          sizes="100vw"
        />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1c0d1a]/80 via-transparent to-transparent" />
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, #1c0d1a 0%, rgba(28,13,26,0.92) 24%, rgba(28,13,26,0.28) 44%, rgba(28,13,26,0) 62%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            "linear-gradient(0deg, #1c0d1a 0%, rgba(28,13,26,0.92) 38%, rgba(28,13,26,0.35) 62%, rgba(28,13,26,0.05) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(0deg, rgba(28,13,26,0.96) 0%, rgba(28,13,26,0.55) 24%, rgba(28,13,26,0) 46%)",
        }}
      />

      <motion.div
        style={reduce ? undefined : { opacity: copyOpacity }}
        className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1240px] flex-col justify-end px-6 pt-28 pb-8 sm:px-10"
      >
        <p className="text-sm font-medium tracking-wide text-brand-lilac">Advertising, brand and experiential</p>
        <h1 aria-label="Make your brand matter." className="hero-display mt-3 max-w-[760px] text-white">
          <span aria-hidden="true">
            <motion.span className="block text-[clamp(1.7rem,3vw,2.5rem)] leading-none font-medium tracking-[-0.03em]" style={reduce ? undefined : { y: makeY }}>
              Make your
            </motion.span>
            <motion.span className="mt-1 block text-[clamp(3.2rem,6.4vw,5.6rem)] leading-[0.88] font-medium tracking-[-0.045em] text-brand-lilac italic" style={reduce ? undefined : { y: wordY }}>
              <span className="inline-grid">
                <span className="invisible col-start-1 row-start-1">voice</span>
                <span className="col-start-1 row-start-1 whitespace-nowrap">
                  {typed}
                  {reduce ? null : <Caret />}
                </span>
              </span>
            </motion.span>
            <motion.span
              className="mt-1 block whitespace-nowrap text-[clamp(4rem,9.4vw,8.4rem)] leading-[0.78] font-medium tracking-[-0.055em] text-transparent italic"
              style={
                reduce
                  ? { WebkitTextStroke: "1.5px rgba(255,255,255,0.92)" }
                  : { WebkitTextStroke: "1.5px rgba(255,255,255,0.92)", x: matterX, y: matterY }
              }
            >
              MATTER.
            </motion.span>
          </span>
        </h1>

        <div className="mt-8 flex max-w-[640px] flex-col items-start gap-4">
          <div className="flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex h-11 items-center rounded-full bg-brand px-5 text-sm font-medium text-white transition hover:bg-brand-deep"
            >
              View the work
              <Arrow />
            </a>
            <a
              href="#contact"
              className="inline-flex h-11 items-center rounded-full border border-white/40 px-5 text-sm font-medium text-white transition hover:bg-white hover:text-brand-ink"
            >
              Get a quote
            </a>
          </div>
          <p className="text-sm leading-6 text-white/75">
            Brand communication, experiential marketing, media planning and digital.
          </p>
        </div>

        <motion.ul
          className="hero-display mt-8 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/20 pt-5 text-lg text-white/90 italic"
          initial={reduce ? false : "hidden"}
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } }}
        >
          {marks.map((mark) => (
            <motion.li key={mark} variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>
              + {mark}
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
}

function useTypedWord(words: string[], reduce: boolean | null) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (reduce) return;

    let wordIndex = 0;
    let count = words[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = words[wordIndex];
      if (!deleting) {
        count += 1;
        setText(word.slice(0, count));
        if (count >= word.length) {
          deleting = true;
          timer = setTimeout(tick, 1500);
          return;
        }
        timer = setTimeout(tick, 95);
        return;
      }

      count -= 1;
      setText(word.slice(0, count));
      if (count <= 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        timer = setTimeout(tick, 280);
        return;
      }
      timer = setTimeout(tick, 55);
    };

    timer = setTimeout(tick, 1400);
    return () => clearTimeout(timer);
  }, [reduce, words]);

  return reduce ? words[0] : text;
}

function Caret() {
  return (
    <span
      aria-hidden="true"
      className="ml-px inline-block h-[0.78em] w-[2px] translate-y-[0.06em] bg-brand-lilac align-middle"
      style={{ animation: "hero-caret 1s steps(1) infinite" }}
    />
  );
}

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="ml-2" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
