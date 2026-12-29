"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

// Rises in with a soft blur the first time it scrolls into view
export const Reveal = ({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) => {
  const reduced = useReducedMotion() ?? false;

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 24, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ type: "spring", stiffness: 90, damping: 20, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const Eyebrow = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span
    className={cn(
      "flex w-fit items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-sm text-muted-foreground",
      className,
    )}
  >
    <span aria-hidden className="size-1.5 rounded-full bg-blue-500" />
    {children}
  </span>
);

export const SectionHeading = ({
  eyebrow,
  title,
  body,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  body?: string;
  className?: string;
}) => (
  <div className={cn("flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between", className)}>
    <Reveal className="flex max-w-2xl flex-col gap-4">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-4xl leading-none font-semibold tracking-tight text-balance sm:text-5xl">{title}</h2>
    </Reveal>
    {body ? (
      <Reveal delay={0.1} className="max-w-sm">
        <p className="text-base text-pretty text-muted-foreground">{body}</p>
      </Reveal>
    ) : null}
  </div>
);
