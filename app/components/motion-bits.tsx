"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionStyle, type MotionValue } from "framer-motion";
import { useEffect, useRef, type CSSProperties, type ReactNode, type Ref } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export function viewProps(reduce: boolean | null) {
  return {
    initial: reduce ? "show" : "hidden",
    whileInView: "show" as const,
    viewport: { once: true, margin: "-80px" as const },
  };
}

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={reduce ? { duration: 0 } : { duration: 0.6, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const value = useMotionValue(0);
  const text = useTransform(value, (latest) => `${Math.round(latest)}`);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      value.set(to);
      return;
    }
    const controls = animate(value, to, { duration: 1.35, ease });
    return () => controls.stop();
  }, [inView, reduce, to, value]);

  return (
    <motion.span ref={ref} className="tabular-nums">
      {text}
    </motion.span>
  );
}

export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.2 });

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-brand"
      style={{ scaleX }}
    />
  );
}

function useScrollText(distance: number) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 1.12", "end 0.08"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance * 0.45]);
  const opacity = useTransform(scrollYProgress, [0, 0.22, 1], [0, 1, 1]);
  return { ref, reduce, y, opacity };
}

function scrollStyle(reduce: boolean | null, style: CSSProperties | undefined, y: MotionValue<number>, opacity: MotionValue<number>, fade: boolean) {
  if (reduce) return style;
  return { ...style, y, opacity: fade ? opacity : 1 } as MotionStyle;
}

export function ScrollHeading({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const { ref, reduce, y, opacity } = useScrollText(64);

  return (
    <motion.h2 ref={ref as Ref<HTMLHeadingElement>} className={className} style={scrollStyle(reduce, style, y, opacity, true)}>
      {children}
    </motion.h2>
  );
}

const scrollTags = {
  p: motion.p,
  h3: motion.h3,
  span: motion.span,
  div: motion.div,
} as const;

export function ScrollText({
  as = "p",
  children,
  className,
  style,
  distance = 40,
  fade = true,
}: {
  as?: keyof typeof scrollTags;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  distance?: number;
  fade?: boolean;
}) {
  const { ref, reduce, y, opacity } = useScrollText(distance);
  const Tag = scrollTags[as];

  return (
    <Tag ref={ref as never} className={className} style={scrollStyle(reduce, style, y, opacity, fade)}>
      {children}
    </Tag>
  );
}

export function SideIn({
  from,
  className,
  children,
  as = "div",
  style,
}: {
  from: "left" | "right";
  className?: string;
  children: ReactNode;
  as?: "div" | "li" | "article";
  style?: CSSProperties;
}) {
  const reduce = useReducedMotion();
  const x = from === "left" ? -96 : 96;
  const Tag = as === "li" ? motion.li : as === "article" ? motion.article : motion.div;

  return (
    <Tag
      className={className}
      style={style}
      initial={reduce ? false : { opacity: 0, x }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={reduce ? { duration: 0 } : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

export function DriftRow({
  children,
  className,
  direction = 1,
}: {
  children: ReactNode;
  className?: string;
  direction?: 1 | -1;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], direction === 1 ? [-18, 18] : [18, -18]);

  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { x }}>
      {children}
    </motion.div>
  );
}

export function ParallaxMedia({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);

  return (
    <div ref={ref} className={className}>
      <motion.div className="absolute inset-[-14%]" style={reduce ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
  );
}
