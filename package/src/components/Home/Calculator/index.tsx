"use client";

import { useId, useState } from "react";
import { motion } from "motion/react";
import { Plane, Repeat, Wallet } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { Rolling } from "@/components/CommonComponents/Phone/screens";
import { Reveal, SectionHeading } from "@/components/CommonComponents/Section";

// Average card purchase, used to guess how many round ups a month brings
const AVERAGE_PURCHASE = 14;
const SALARY = 4200;
const GOAL = 3000;

const roundModes = [
  { id: "1", label: "To $1", average: 0.5 },
  { id: "2", label: "To $2", average: 1 },
  { id: "5", label: "To $5", average: 2.5 },
];

const months = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];

const money = (value: number) => `$${Math.round(value).toLocaleString("en-US")}`;
const first = (value: number | readonly number[]) => (Array.isArray(value) ? value[0] : (value as number));

const Calculator = () => {
  const id = useId();
  const [spend, setSpend] = useState(2000);
  const [mode, setMode] = useState("1");
  const [percent, setPercent] = useState(10);

  const average = roundModes.find((item) => item.id === mode)?.average ?? 0.5;
  const roundUps = (spend / AVERAGE_PURCHASE) * average;
  const payday = (SALARY * percent) / 100;
  const monthly = roundUps + payday;
  const yearly = monthly * 12;
  const goalMonths = monthly > 0 ? Math.ceil(GOAL / monthly) : null;

  return (
    <section id="savings" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        <SectionHeading
          eyebrow="Savings calculator"
          title="See what saving on autopilot adds up to."
          body="Move the sliders to match your month. The math is the same Coinly runs for you in the background."
        />

        <div className="grid gap-4 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-8 rounded-4xl border border-border bg-background p-6 sm:p-8">
              <div className="flex flex-col gap-4">
                <div className="flex items-baseline justify-between gap-4">
                  <p id={`${id}-spend`} className="text-sm font-medium">
                    Card spend per month
                  </p>
                  <span className="text-2xl font-semibold tracking-tight tabular-nums">{money(spend)}</span>
                </div>
                <Slider aria-labelledby={`${id}-spend`} min={500} max={6000} step={100} value={[spend]} onValueChange={(value) => setSpend(first(value))} />
                <span className="flex justify-between text-xs text-muted-foreground" aria-hidden>
                  <span>$500</span>
                  <span>$6,000</span>
                </span>
              </div>

              <fieldset className="flex flex-col gap-3">
                <legend className="mb-3 text-sm font-medium">Round each purchase up</legend>
                <div className="grid grid-cols-3 gap-1 rounded-2xl bg-muted p-1">
                  {roundModes.map((item) => (
                    <label
                      key={item.id}
                      className={cn(
                        "relative isolate flex cursor-pointer items-center justify-center rounded-xl py-2 text-sm transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
                        mode === item.id ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <input
                        type="radio"
                        name={`${id}-round`}
                        value={item.id}
                        checked={mode === item.id}
                        onChange={() => setMode(item.id)}
                        className="sr-only"
                      />
                      {mode === item.id ? (
                        <motion.span
                          layoutId={`${id}-round-pill`}
                          aria-hidden
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-xl bg-background"
                        />
                      ) : null}
                      {item.label}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="flex flex-col gap-4">
                <div className="flex items-baseline justify-between gap-4">
                  <p id={`${id}-payday`} className="text-sm font-medium">
                    Save from each payday
                  </p>
                  <span className="text-2xl font-semibold tracking-tight tabular-nums">{percent}%</span>
                </div>
                <Slider aria-labelledby={`${id}-payday`} min={0} max={25} step={1} value={[percent]} onValueChange={(value) => setPercent(first(value))} />
                <span className="text-xs text-muted-foreground">Based on a {money(SALARY)} monthly paycheck</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="flex h-full flex-col gap-8 rounded-4xl bg-gray-950 p-6 text-white sm:p-8 dark:bg-muted dark:text-foreground">
              <div data-coin-target className="flex w-fit flex-col gap-2">
                <span className="text-sm opacity-70">Saved in your first year</span>
                <Rolling value={yearly} format={money} className="text-5xl font-semibold tracking-tight sm:text-6xl" />
              </div>

              {/* Running total, month by month */}
              <div className="flex h-32 items-end justify-between" aria-hidden>
                {months.map((month, index) => {
                  const height = ((index + 1) / months.length) * 100;

                  return (
                    <span key={month} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                      <motion.span
                        initial={{ height: "0%" }}
                        whileInView={{ height: `${Math.max(height, 4)}%` }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 90, damping: 18, delay: index * 0.04 }}
                        className={cn("w-2 rounded-full sm:w-2.5", index === months.length - 1 ? "bg-blue-500" : "bg-white/20 dark:bg-foreground/20")}
                      />
                      <span className="text-xs opacity-60">{month[0]}</span>
                    </span>
                  );
                })}
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Round ups", value: money(roundUps), icon: Repeat, tone: "bg-orange-400/20 text-orange-400" },
                  { label: "Payday rule", value: money(payday), icon: Wallet, tone: "bg-teal-400/20 text-teal-400" },
                  {
                    label: "Japan trip",
                    value: goalMonths ? `${goalMonths} months` : "Set a rule",
                    icon: Plane,
                    tone: "bg-sky-400/20 text-sky-400",
                  },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-3 rounded-2xl border border-white/10 p-3 dark:border-border">
                    <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl", row.tone)}>
                      <row.icon aria-hidden className="size-4" />
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span className="text-xs opacity-70">{row.label}{row.label === "Japan trip" ? "" : " / mo"}</span>
                      <span className="text-sm font-semibold tabular-nums">{row.value}</span>
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-xs opacity-60">
                An estimate for illustration, assuming a {money(AVERAGE_PURCHASE)} average purchase. Your results depend on how you spend.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Calculator;
