"use client";

import { MotionConfig, motion, type HTMLMotionProps } from "motion/react";

/** Honors the OS "reduce motion" setting for every motion component below it. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

type RevealProps = HTMLMotionProps<"div"> & { delay?: number; y?: number };

/** Fades and lifts its children in the first time they scroll into view. */
export function Reveal({ delay = 0, y = 40, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function SectionLabel({
  index,
  children,
}: {
  index: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal
      y={16}
      className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-fog"
    >
      <span className="text-volt">{index}</span>
      <span className="h-px w-10 bg-line" />
      {children}
    </Reveal>
  );
}
