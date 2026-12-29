"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Check,
  Coffee,
  Dumbbell,
  Lock,
  Music,
  ScanFace,
  ShieldCheck,
  Tv,
  Unlock,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PEOPLE } from "@/components/CommonComponents/People/data";
import { Reveal, SectionHeading } from "@/components/CommonComponents/Section";

// Calls back every `ms` while motion is allowed, used by the looping card demos
const useLoop = (count: number, ms: number) => {
  const reduced = useReducedMotion() ?? false;
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduced) return undefined;
    const timer = window.setInterval(() => setTick((value) => (value + 1) % count), ms);
    return () => window.clearInterval(timer);
  }, [count, ms, reduced]);

  return tick;
};

const Card = ({
  title,
  body,
  children,
  className,
  delay,
}: {
  title: string;
  body: string;
  children: ReactNode;
  className?: string;
  delay?: number;
}) => (
  <Reveal delay={delay} className={cn("flex", className)}>
    <article className="flex w-full flex-col overflow-hidden rounded-3xl border border-border bg-background">
      <div className="relative flex min-h-56 flex-1 items-center justify-center overflow-hidden bg-muted/50 p-6">{children}</div>
      <div className="flex flex-col gap-1.5 p-6">
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        <p className="text-sm text-pretty text-muted-foreground">{body}</p>
      </div>
    </article>
  </Reveal>
);

// Face scan that unlocks, then locks again
const SecurityDemo = () => {
  const tick = useLoop(2, 2400);
  const open = tick === 1;

  return (
    <div className="flex items-center gap-6">
      <div className="relative flex size-32 items-center justify-center">
        {["top-0 left-0 border-t-4 border-l-4 rounded-tl-2xl", "top-0 right-0 border-t-4 border-r-4 rounded-tr-2xl", "bottom-0 left-0 border-b-4 border-l-4 rounded-bl-2xl", "right-0 bottom-0 border-r-4 border-b-4 rounded-br-2xl"].map((corner) => (
          <span
            key={corner}
            aria-hidden
            className={cn("absolute size-8 transition-colors duration-500", corner, open ? "border-teal-400" : "border-blue-500")}
          />
        ))}
        <ScanFace aria-hidden className={cn("size-14 transition-colors duration-500", open ? "text-teal-400" : "text-foreground")} />
        {!open ? (
          <motion.span
            aria-hidden
            animate={{ y: [-44, 44, -44] }}
            transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity }}
            className="absolute inset-x-3 h-0.5 rounded-full bg-blue-500 motion-reduce:hidden"
          />
        ) : null}
      </div>
      <div className="flex flex-col gap-2">
        <span
          className={cn(
            "flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors duration-500",
            open ? "bg-teal-400/15 text-teal-400" : "bg-blue-500/15 text-blue-500",
          )}
        >
          {open ? <Unlock aria-hidden className="size-3.5" /> : <Lock aria-hidden className="size-3.5" />}
          {open ? "Unlocked" : "Face ID"}
        </span>
        {["256-bit encryption", "Read-only bank links", "FDIC insured partners"].map((item) => (
          <span key={item} className="flex items-center gap-2 text-sm">
            <ShieldCheck aria-hidden className="size-4 text-teal-400" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

const subscriptions: { name: string; note: string; amount: string; icon: LucideIcon; tone: string; idle?: boolean }[] = [
  { name: "Streamflix", note: "Watched yesterday", amount: "$15.99", icon: Tv, tone: "bg-orange-400/15 text-orange-400" },
  { name: "Tunebox", note: "Played today", amount: "$10.99", icon: Music, tone: "bg-sky-400/15 text-sky-400" },
  { name: "FitClub", note: "Not used in 63 days", amount: "$39.00", icon: Dumbbell, tone: "bg-amber-300/20 text-orange-400", idle: true },
];

// Finds the gym nobody goes to and cancels it
const SubscriptionsDemo = () => {
  const tick = useLoop(3, 1800);

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      {subscriptions.map((item) => {
        const flagged = item.idle && tick >= 1;
        const cancelled = item.idle && tick === 2;

        return (
          <div
            key={item.name}
            className={cn(
              "flex items-center gap-3 rounded-2xl border bg-background p-3 transition-colors duration-500",
              flagged ? "border-orange-400/50" : "border-border",
            )}
          >
            <span className={cn("flex size-9 items-center justify-center rounded-xl", item.tone)}>
              <item.icon aria-hidden className="size-4" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col leading-tight">
              <span className={cn("text-sm font-medium", cancelled && "text-muted-foreground line-through")}>{item.name}</span>
              <span className={cn("text-xs", flagged ? "text-orange-400" : "text-muted-foreground")}>{item.note}</span>
            </span>
            <AnimatePresence mode="wait" initial={false}>
              {cancelled ? (
                <motion.span
                  key="done"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1 rounded-full bg-teal-400/15 px-2 py-0.5 text-xs font-medium text-teal-400"
                >
                  <Check aria-hidden className="size-3" />
                  Saved $468/yr
                </motion.span>
              ) : flagged ? (
                <motion.span
                  key="cancel"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-full bg-foreground px-2.5 py-0.5 text-xs font-medium text-background"
                >
                  Cancel
                </motion.span>
              ) : (
                <motion.span key="price" className="text-sm font-medium tabular-nums">
                  {item.amount}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

// A coffee rounds up and the spare change drops into the jar
const RoundUpDemo = () => {
  const tick = useLoop(4, 1500);
  const total = 12.4 + tick * 0.6;

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <span className="flex items-center gap-3 rounded-2xl border border-border bg-background p-3 pe-4">
        <span className="flex size-9 items-center justify-center rounded-xl bg-orange-400/15 text-orange-400">
          <Coffee aria-hidden className="size-4" />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-medium">Coffee $6.40</span>
          <span className="text-xs text-muted-foreground">Rounded to $7.00</span>
        </span>
      </span>
      <div data-coin-target className="relative flex h-20 w-28 items-end justify-center rounded-b-3xl border-2 border-t-0 border-foreground/20">
        <AnimatePresence>
          <motion.span
            key={tick}
            aria-hidden
            initial={{ y: -70, opacity: 0, rotate: 0 }}
            animate={{ y: -20, opacity: [0, 1, 1, 0], rotate: 360 }}
            transition={{ duration: 0.9, ease: "easeIn" }}
            className="absolute top-0 flex size-7 items-center justify-center rounded-full border-2 border-orange-400 bg-amber-300 text-xs font-bold text-gray-950 motion-reduce:hidden"
          >
            $
          </motion.span>
        </AnimatePresence>
        <motion.span
          initial={false}
          animate={{ height: `${30 + tick * 15}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          className="w-full rounded-b-3xl bg-teal-400/30"
        />
        <span className="absolute bottom-2 text-sm font-semibold tabular-nums">${total.toFixed(2)}</span>
      </div>
    </div>
  );
};

// Two people on one budget
const SharedDemo = () => {
  const tick = useLoop(2, 2200);
  const spent = tick === 0 ? 1240 : 1318;

  return (
    <div className="flex w-full max-w-xs flex-col gap-4 rounded-2xl border border-border bg-background p-4">
      <span className="flex items-center justify-between">
        <span className="flex -space-x-2">
          {[PEOPLE.jenny, PEOPLE.ben].map((person) => (
            <img key={person.name} src={person.photo} alt="" className="size-8 rounded-full object-cover ring-2 ring-background" />
          ))}
        </span>
        <span className="text-xs text-muted-foreground">Home budget</span>
      </span>
      <span className="flex items-baseline justify-between">
        <span className="text-2xl font-semibold tracking-tight tabular-nums">${spent.toLocaleString("en-US")}</span>
        <span className="text-xs text-muted-foreground">of $2,000</span>
      </span>
      <span className="flex h-2 overflow-hidden rounded-full bg-muted">
        <motion.span initial={false} animate={{ width: "38%" }} className="h-full bg-blue-500" />
        <motion.span
          initial={false}
          animate={{ width: `${(spent / 2000) * 100 - 38}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
          className="h-full bg-sky-400"
        />
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={tick}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="text-xs text-muted-foreground"
        >
          {tick === 0 ? "Jenny added groceries, $64.20" : "Ben added the power bill, $78.00"}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

const rates = [
  { pair: "USD to EUR", values: ["0.9214", "0.9218", "0.9209"] },
  { pair: "USD to JPY", values: ["154.30", "154.42", "154.18"] },
  { pair: "USD to GBP", values: ["0.7862", "0.7859", "0.7871"] },
];

// Live rates that tick
const CurrencyDemo = () => {
  const tick = useLoop(3, 1600);

  return (
    <div className="flex w-full max-w-xs flex-col divide-y divide-border rounded-2xl border border-border bg-background">
      {rates.map((rate) => {
        const value = rate.values[tick];
        const before = rate.values[(tick + 2) % 3];
        const up = Number(value) >= Number(before);

        return (
          <span key={rate.pair} className="flex items-center justify-between px-4 py-3 text-sm">
            <span className="text-muted-foreground">{rate.pair}</span>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={value}
                initial={{ opacity: 0, y: up ? 10 : -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: up ? -10 : 10 }}
                className={cn("font-medium tabular-nums", up ? "text-teal-400" : "text-orange-400")}
              >
                {value}
              </motion.span>
            </AnimatePresence>
          </span>
        );
      })}
    </div>
  );
};

const Features = () => (
  <section className="relative z-10 -mt-10 rounded-t-4xl bg-background px-4 pt-24 pb-24 sm:px-6 lg:px-8">
    <div className="mx-auto flex max-w-7xl flex-col gap-12">
      <SectionHeading
        eyebrow="Why Coinly"
        title="Built like a bank. Feels like a friend."
        body="The serious parts are handled quietly in the background, so the app can stay simple and calm."
      />
      <div className="grid gap-4 lg:grid-cols-6">
        <Card className="lg:col-span-3" title="Locked down by default" body="Face ID on every open, read-only bank links and deposits held at FDIC insured partner banks.">
          <SecurityDemo />
        </Card>
        <Card className="lg:col-span-3" delay={0.05} title="Subscriptions, found" body="Coinly spots every recurring charge and flags the ones you stopped using, then cancels them for you.">
          <SubscriptionsDemo />
        </Card>
        <Card className="lg:col-span-2" delay={0.1} title="Spare change that adds up" body="Every purchase rounds up to the next dollar and drops into a goal.">
          <RoundUpDemo />
        </Card>
        <Card className="lg:col-span-2" delay={0.15} title="Budgets for two" body="Share a budget with a partner or roommate and see each other's spend live.">
          <SharedDemo />
        </Card>
        <Card className="lg:col-span-2" delay={0.2} title="Spend in any currency" body="Hold and send 30+ currencies at the real rate with no hidden markup.">
          <CurrencyDemo />
        </Card>
      </div>
    </div>
  </section>
);

export default Features;
