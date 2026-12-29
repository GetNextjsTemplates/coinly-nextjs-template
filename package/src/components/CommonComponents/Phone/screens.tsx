"use client";

import { useEffect, type ReactNode } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Bell,
  Bitcoin,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  Coffee,
  CreditCard,
  Dumbbell,
  Eye,
  Flame,
  Landmark,
  PiggyBank,
  Plane,
  Plus,
  ReceiptText,
  Repeat,
  ShoppingBag,
  Tv,
  TrendingUp,
  Trophy,
  Users,
  UtensilsCrossed,
  Wallet,
  Zap,
  House,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PEOPLE } from "@/components/CommonComponents/People/data";
import type { IslandNote, TabId } from "@/components/CommonComponents/Phone";

export type ScreenId = "home" | "insights" | "goals" | "split" | "friend" | "bills";

// Small helpers

const usd = (value: number, cents = true) =>
  value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  });

// A number that rolls to its new value instead of jumping
export const Rolling = ({
  value,
  format = (v: number) => usd(v),
  className,
}: {
  value: number;
  format?: (value: number) => string;
  className?: string;
}) => {
  const reduced = useReducedMotion() ?? false;
  const count = useMotionValue(value);
  const text = useTransform(count, (v) => format(v));

  useEffect(() => {
    if (reduced) {
      count.set(value);
      return undefined;
    }
    const controls = animate(count, value, { duration: 0.8, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [count, reduced, value]);

  return <motion.span className={cn("tabular-nums", className)}>{text}</motion.span>;
};

// Mounts its children with a soft rise when `show` turns on
const Appear = ({
  show,
  children,
  className,
}: {
  show: boolean;
  children: ReactNode;
  className?: string;
}) => (
  <AnimatePresence initial={false}>
    {show ? (
      <motion.div
        initial={{ opacity: 0, height: 0, y: 8 }}
        animate={{ opacity: 1, height: "auto", y: 0 }}
        exit={{ opacity: 0, height: 0, y: -8 }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        className={cn("overflow-hidden", className)}
      >
        {children}
      </motion.div>
    ) : null}
  </AnimatePresence>
);

const Tile = ({ icon: Icon, tone, className }: { icon: LucideIcon; tone: string; className?: string }) => (
  <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl", tone, className)}>
    <Icon aria-hidden className="size-4" />
  </span>
);

const Toggle = ({ on }: { on: boolean }) => (
  <span
    className={cn(
      "flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors duration-300",
      on ? "justify-end bg-blue-500" : "justify-start bg-muted",
    )}
  >
    <motion.span layout transition={{ type: "spring", stiffness: 500, damping: 32 }} className="size-4 rounded-full bg-white" />
  </span>
);

const Face = ({ src, className }: { src: string; className?: string }) => (
  <img src={src} alt="" className={cn("size-8 shrink-0 rounded-full object-cover", className)} />
);

const ScreenHeader = ({ title, right }: { title: string; right?: ReactNode }) => (
  <div className="flex items-center justify-between pt-3 pb-3">
    <span className="flex items-center gap-2">
      <span className="flex size-8 items-center justify-center rounded-full border border-border">
        <ChevronLeft aria-hidden className="size-4" />
      </span>
      <span className="text-base font-semibold">{title}</span>
    </span>
    {right}
  </div>
);

// Home

const accounts = [
  { name: "Checking", bank: "Chase", amount: 8240.18, icon: Landmark, tone: "bg-blue-500/15 text-blue-500" },
  { name: "Savings", bank: "4.1% APY", amount: 3900, icon: PiggyBank, tone: "bg-teal-400/15 text-teal-400" },
  { name: "Visa", bank: "•• 4021", amount: -340.32, icon: CreditCard, tone: "bg-orange-400/15 text-orange-400" },
];

const recent = [
  { name: "Blue Bottle", note: "Coffee · 8:12 AM", amount: "-$6.40", icon: Coffee, tone: "bg-orange-400/15 text-orange-400" },
  { name: "Salary", note: "Acme Inc. · Yesterday", amount: "+$4,200.00", icon: ArrowDownLeft, tone: "bg-teal-400/15 text-teal-400", income: true },
  { name: "Uniqlo", note: "Shopping · Yesterday", amount: "-$89.90", icon: ShoppingBag, tone: "bg-sky-400/15 text-sky-400" },
  { name: "Uber", note: "Transport · Nov 12", amount: "-$18.20", icon: Car, tone: "bg-amber-300/20 text-orange-400" },
];

const HomeScreen = () => (
  <div className="flex flex-col gap-4 px-5">
    <div className="flex items-center justify-between pt-3">
      <span className="flex items-center gap-2.5">
        <Face src={PEOPLE.jenny.photo} className="size-9" />
        <span className="flex flex-col leading-tight">
          <span className="text-xs text-muted-foreground">Good morning</span>
          <span className="text-sm font-semibold">Jenny Wilson</span>
        </span>
      </span>
      <span className="relative flex size-9 items-center justify-center rounded-full border border-border">
        <Bell aria-hidden className="size-4" />
        <span className="absolute top-1.5 right-2 size-2 rounded-full bg-orange-400 ring-2 ring-background" />
      </span>
    </div>

    <div className="relative overflow-hidden rounded-2xl bg-blue-500 p-4 text-white">
      <span aria-hidden className="absolute -top-10 -right-8 size-32 rounded-full bg-white/10" />
      <span aria-hidden className="absolute -right-4 -bottom-14 size-28 rounded-full bg-white/10" />
      <span className="relative flex items-center gap-1.5 text-xs opacity-80">
        Total balance
        <Eye aria-hidden className="size-3.5" />
      </span>
      <span className="relative mt-1 block text-3xl font-semibold tracking-tight tabular-nums">$12,480.50</span>
      <span className="relative mt-3 flex items-center justify-between text-xs">
        <span className="flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5">
          <ArrowUpRight aria-hidden className="size-3" />
          +$284.20 today
        </span>
        <span className="opacity-80">3 accounts</span>
      </span>
    </div>

    <div className="grid grid-cols-4 gap-2">
      {[
        { label: "Send", icon: ArrowUpRight },
        { label: "Request", icon: ArrowDownLeft },
        { label: "Top up", icon: Plus },
        { label: "Split", icon: Users },
      ].map((action) => (
        <span key={action.label} className="flex flex-col items-center gap-1.5 text-xs">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-muted">
            <action.icon aria-hidden className="size-4" />
          </span>
          {action.label}
        </span>
      ))}
    </div>

    <div className="flex flex-col gap-2">
      <span className="flex items-center justify-between text-xs">
        <span className="font-medium">Accounts</span>
        <span className="text-muted-foreground">See all</span>
      </span>
      <div className="flex gap-2">
        {accounts.map((account) => (
          <span key={account.name} className="flex min-w-0 flex-1 flex-col gap-2 rounded-xl border border-border p-2.5">
            <Tile icon={account.icon} tone={account.tone} className="size-7 rounded-lg" />
            <span className="flex flex-col leading-tight">
              <span className="truncate text-xs text-muted-foreground">{account.name}</span>
              <span className="truncate text-xs font-semibold tabular-nums">{usd(account.amount, false)}</span>
            </span>
          </span>
        ))}
      </div>
    </div>

    <div className="flex flex-col gap-2.5">
      <span className="text-xs font-medium">Recent</span>
      {recent.map((item) => (
        <div key={item.name} className="flex items-center gap-3">
          <Tile icon={item.icon} tone={item.tone} />
          <span className="flex min-w-0 flex-1 flex-col leading-tight">
            <span className="truncate text-sm font-medium">{item.name}</span>
            <span className="truncate text-xs text-muted-foreground">{item.note}</span>
          </span>
          <span className={cn("text-sm font-medium tabular-nums", item.income && "text-teal-400")}>{item.amount}</span>
        </div>
      ))}
    </div>
  </div>
);

// Insights

const slices = [
  { label: "Bills", value: 0.3, amount: 655, icon: Zap, tone: "bg-blue-500/15 text-blue-500", dot: "bg-blue-500" },
  { label: "Food and drink", value: 0.32, amount: 698, icon: UtensilsCrossed, tone: "bg-orange-400/15 text-orange-400", dot: "bg-orange-400" },
  { label: "Shopping", value: 0.24, amount: 524, icon: ShoppingBag, tone: "bg-sky-400/15 text-sky-400", dot: "bg-sky-400" },
  { label: "Transport", value: 0.14, amount: 307, icon: Car, tone: "bg-teal-400/15 text-teal-400", dot: "bg-teal-400" },
];

const months = [
  { label: "Jun", value: 62 },
  { label: "Jul", value: 74 },
  { label: "Aug", value: 58 },
  { label: "Sep", value: 70 },
  { label: "Oct", value: 66 },
  { label: "Nov", value: 84 },
];

// Thin blue ring: this month's spend against the monthly budget
const Donut = () => (
  <svg viewBox="0 0 44 44" className="size-28 -rotate-90" aria-hidden>
    <circle cx="22" cy="22" r="18" fill="none" strokeWidth="3" className="stroke-muted" />
    <motion.circle
      cx="22"
      cy="22"
      r="18"
      fill="none"
      strokeWidth="3"
      strokeLinecap="round"
      className="stroke-blue-500"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 2184 / 3000 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    />
  </svg>
);

const InsightsScreen = ({ sub }: { sub: number }) => (
  <div className="flex flex-col gap-3.5 px-5">
    <ScreenHeader
      title="Insights"
      right={
        <span className="flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-xs">
          November
          <ChevronRight aria-hidden className="size-3" />
        </span>
      }
    />

    <div className="grid grid-cols-3 rounded-xl bg-muted p-1 text-center text-xs">
      {["Week", "Month", "Year"].map((range) => (
        <span
          key={range}
          className={cn("rounded-lg py-1.5", range === "Month" ? "bg-background font-medium" : "text-muted-foreground")}
        >
          {range}
        </span>
      ))}
    </div>

    <div className="flex items-center gap-4">
      <div className="relative">
        <Donut />
        <span className="absolute inset-0 flex flex-col items-center justify-center leading-tight">
          <span className="text-xs text-muted-foreground">Spent</span>
          <span className="text-base font-semibold tabular-nums">$2,184</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2">
        {slices.map((slice) => (
          <span key={slice.label} className="flex items-center gap-2 text-xs">
            <span className={cn("size-2 rounded-full", slice.dot)} />
            <span className="flex-1 truncate">{slice.label}</span>
            <span className="text-muted-foreground tabular-nums">{Math.round(slice.value * 100)}%</span>
          </span>
        ))}
      </div>
    </div>

    <Appear show={sub >= 1}>
      <div className="flex flex-col gap-2 rounded-2xl border border-border p-3">
        <span className="flex items-center justify-between text-xs">
          <span className="font-medium">Last 6 months</span>
          <span className="flex items-center gap-1 rounded-full bg-orange-400/15 px-2 py-0.5 text-orange-400">
            <TrendingUp aria-hidden className="size-3" />
            12% vs Oct
          </span>
        </span>
        <div className="flex h-16 items-end gap-2">
          {months.map((month, index) => (
            <span key={month.label} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <motion.span
                initial={{ height: "0%" }}
                animate={{ height: `${month.value}%` }}
                transition={{ type: "spring", stiffness: 140, damping: 18, delay: index * 0.05 }}
                className={cn("w-full rounded-md", index === months.length - 1 ? "bg-blue-500" : "bg-muted")}
              />
              <span className="text-xs text-muted-foreground">{month.label}</span>
            </span>
          ))}
        </div>
      </div>
    </Appear>

    <Appear show={sub >= 2}>
      <div className="flex items-center gap-3 rounded-2xl border border-orange-400/40 bg-orange-400/10 p-3">
        <Tile icon={UtensilsCrossed} tone="bg-orange-400/20 text-orange-400" />
        <span className="flex min-w-0 flex-1 flex-col leading-tight">
          <span className="text-sm font-medium">Food and drink</span>
          <span className="text-xs text-muted-foreground">24 purchases this month</span>
        </span>
        <span className="text-sm font-semibold tabular-nums">$698</span>
      </div>
    </Appear>

    <Appear show={sub >= 3}>
      <div className="flex flex-col gap-2 rounded-2xl bg-gray-950 p-3 text-white dark:bg-foreground dark:text-background">
        <span className="flex items-center gap-2 text-xs font-medium">
          <Flame aria-hidden className="size-3.5 text-amber-300" />
          Dining budget 80% used
        </span>
        <span className="h-1.5 overflow-hidden rounded-full bg-white/15 dark:bg-background/20">
          <motion.span
            initial={{ width: "0%" }}
            animate={{ width: "80%" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="block h-full rounded-full bg-amber-300"
          />
        </span>
        <span className="text-xs opacity-70">$96 left until Nov 30</span>
      </div>
    </Appear>
  </div>
);

// Goals

const goalSteps = [2400, 2404.6, 2824.6, 3000];

const GoalsScreen = ({ sub }: { sub: number }) => {
  const saved = goalSteps[Math.min(sub, goalSteps.length - 1)];
  const done = sub >= 3;

  return (
    <div className="flex flex-col gap-3.5 px-5">
      <ScreenHeader
        title="Goals"
        right={
          <span className="flex size-8 items-center justify-center rounded-full bg-foreground text-background">
            <Plus aria-hidden className="size-4" />
          </span>
        }
      />

      <div className="flex flex-col items-center gap-3 rounded-2xl border border-border p-4">
        <span className="flex w-full items-center gap-2.5">
          <Tile icon={Plane} tone="bg-sky-400/15 text-sky-400" />
          <span className="flex flex-1 flex-col leading-tight">
            <span className="text-sm font-semibold">Trip to Japan</span>
            <span className="text-xs text-muted-foreground">Tokyo · April 2027</span>
          </span>
          <AnimatePresence>
            {done ? (
              <motion.span
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-1 rounded-full bg-teal-400/15 px-2 py-0.5 text-xs font-medium text-teal-400"
              >
                <Check aria-hidden className="size-3" />
                Done
              </motion.span>
            ) : null}
          </AnimatePresence>
        </span>

        <div className="relative">
          <svg viewBox="0 0 44 44" className="size-36 -rotate-90" aria-hidden>
            <circle cx="22" cy="22" r="18" fill="none" strokeWidth="4" className="stroke-muted" />
            <motion.circle
              cx="22"
              cy="22"
              r="18"
              fill="none"
              strokeWidth="4"
              strokeLinecap="round"
              className={cn("transition-colors duration-500", done ? "stroke-teal-400" : "stroke-blue-500")}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: saved / 3000 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>
          <span className="absolute inset-0 flex flex-col items-center justify-center leading-tight">
            <Rolling value={saved} className="text-xl font-semibold tracking-tight" />
            <span className="text-xs text-muted-foreground">of $3,000</span>
          </span>
          <AnimatePresence>
            {done
              ? [0, 1, 2, 3, 4, 5, 6, 7].map((index) => (
                  <motion.span
                    key={index}
                    aria-hidden
                    initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
                    animate={{
                      opacity: 0,
                      x: Math.cos((index / 8) * Math.PI * 2) * 84,
                      y: Math.sin((index / 8) * Math.PI * 2) * 84,
                      scale: 1,
                    }}
                    transition={{ duration: 1.1, ease: "easeOut" }}
                    className={cn(
                      "absolute top-1/2 left-1/2 size-2 rounded-full",
                      ["bg-amber-300", "bg-teal-400", "bg-sky-400", "bg-orange-400"][index % 4],
                    )}
                  />
                ))
              : null}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium">Auto save rules</span>
        {[
          { label: "Round up purchases", note: "To the next dollar", icon: Repeat, on: sub >= 1 },
          { label: "10% of every payday", note: "From Acme Inc. salary", icon: Wallet, on: sub >= 2 },
        ].map((rule) => (
          <span key={rule.label} className="flex items-center gap-3 rounded-xl border border-border p-2.5">
            <Tile icon={rule.icon} tone="bg-muted text-foreground" className="size-8 rounded-lg" />
            <span className="flex min-w-0 flex-1 flex-col leading-tight">
              <span className="truncate text-xs font-medium">{rule.label}</span>
              <span className="truncate text-xs text-muted-foreground">{rule.note}</span>
            </span>
            <Toggle on={rule.on} />
          </span>
        ))}
      </div>

      <Appear show={sub >= 1}>
        <span className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Last added</span>
          <span className="font-medium text-teal-400 tabular-nums">
            {sub >= 2 ? "+$420.00 payday" : "+$4.60 round up"}
          </span>
        </span>
      </Appear>
    </div>
  );
};

// Split, on Jenny's phone

const table = [
  { person: PEOPLE.jenny, label: "You" },
  { person: PEOPLE.linda, label: "Linda" },
  { person: PEOPLE.albert, label: "Albert" },
  { person: PEOPLE.emily, label: "Emily" },
];

const splitStatus = (index: number, sub: number) => {
  if (index === 0) return "paid";
  if (sub === 0) return "draft";
  if (index === 1) return sub >= 2 ? "paid" : "sent";
  return sub >= 3 ? "paid" : "sent";
};

const SplitScreen = ({ sub }: { sub: number }) => {
  const paid = table.filter((_, index) => splitStatus(index, sub) === "paid").length;

  return (
    <div className="flex flex-col gap-3.5 px-5">
      <ScreenHeader title="Split bill" />

      <div className="flex flex-col gap-1 rounded-2xl bg-muted p-4">
        <span className="flex items-center gap-2 text-xs text-muted-foreground">
          <UtensilsCrossed aria-hidden className="size-3.5" />
          Dinner at Nori · Fri, Nov 14
        </span>
        <span className="text-3xl font-semibold tracking-tight tabular-nums">$186.00</span>
        <span className="text-xs text-muted-foreground">4 people · $46.50 each</span>
      </div>

      <div className="grid grid-cols-3 rounded-xl border border-border p-1 text-center text-xs">
        {["Evenly", "By item", "Custom"].map((mode) => (
          <span key={mode} className={cn("rounded-lg py-1.5", mode === "Evenly" ? "bg-foreground font-medium text-background" : "text-muted-foreground")}>
            {mode}
          </span>
        ))}
      </div>

      <div className="flex flex-col gap-2.5">
        {table.map((row, index) => {
          const status = splitStatus(index, sub);

          return (
            <span key={row.label} className="flex items-center gap-3">
              <Face src={row.person.photo} />
              <span className="flex flex-1 flex-col leading-tight">
                <span className="text-sm font-medium">{row.label}</span>
                <span className="text-xs text-muted-foreground tabular-nums">$46.50</span>
              </span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={status}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                    status === "paid" && "bg-teal-400/15 text-teal-400",
                    status === "sent" && "bg-amber-300/20 text-orange-400",
                    status === "draft" && "bg-muted text-muted-foreground",
                  )}
                >
                  {status === "paid" ? <Check aria-hidden className="size-3" /> : null}
                  {status === "paid" ? "Paid" : status === "sent" ? "Requested" : "Not sent"}
                </motion.span>
              </AnimatePresence>
            </span>
          );
        })}
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="flex justify-between text-xs">
          <span className="text-muted-foreground">Settled</span>
          <span className="font-medium tabular-nums">{paid} of 4 paid</span>
        </span>
        <span className="h-1.5 overflow-hidden rounded-full bg-muted">
          <motion.span
            initial={false}
            animate={{ width: `${(paid / 4) * 100}%` }}
            transition={{ type: "spring", stiffness: 140, damping: 22 }}
            className="block h-full rounded-full bg-teal-400"
          />
        </span>
      </div>

      <span
        className={cn(
          "flex h-11 items-center justify-center gap-2 rounded-xl text-sm font-medium transition-colors duration-300",
          sub >= 3 ? "bg-teal-400 text-gray-950" : sub === 0 ? "bg-blue-500 text-white" : "bg-muted text-muted-foreground",
        )}
      >
        {sub >= 3 ? <Check aria-hidden className="size-4" /> : null}
        {sub >= 3 ? "All settled" : sub === 0 ? "Send 3 requests" : `Waiting on ${4 - paid}`}
      </span>
    </div>
  );
};

// Linda's phone, where the request lands

const FriendScreen = ({ sub }: { sub: number }) => (
  <div className="flex h-full flex-col gap-4 px-5">
    <div className="flex items-center justify-between pt-3">
      <span className="flex items-center gap-2.5">
        <Face src={PEOPLE.linda.photo} className="size-9" />
        <span className="flex flex-col leading-tight">
          <span className="text-xs text-muted-foreground">Good evening</span>
          <span className="text-sm font-semibold">Linda Moore</span>
        </span>
      </span>
      <span className="flex size-9 items-center justify-center rounded-full border border-border">
        <Bell aria-hidden className="size-4" />
      </span>
    </div>

    <AnimatePresence mode="wait" initial={false}>
      {sub >= 2 ? (
        <motion.div
          key="paid"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
          className="flex flex-1 flex-col items-center justify-center gap-3 pb-10 text-center"
        >
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
            className="flex size-16 items-center justify-center rounded-full bg-teal-400 text-gray-950"
          >
            <Check aria-hidden className="size-8" />
          </motion.span>
          <span className="text-2xl font-semibold tracking-tight tabular-nums">$46.50</span>
          <span className="text-sm text-muted-foreground">Paid to Jenny for Dinner at Nori</span>
          <span className="flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs">
            <Face src={PEOPLE.jenny.photo} className="size-5" />
            Just now
          </span>
        </motion.div>
      ) : sub >= 1 ? (
        <motion.div
          key="request"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ type: "spring", stiffness: 220, damping: 24 }}
          className="flex flex-col gap-3 rounded-2xl border border-border p-4"
        >
          <span className="flex items-center gap-3">
            <Face src={PEOPLE.jenny.photo} className="size-10" />
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-semibold">Jenny requested</span>
              <span className="text-xs text-muted-foreground">Dinner at Nori · 4 people</span>
            </span>
          </span>
          <span className="text-3xl font-semibold tracking-tight tabular-nums">$46.50</span>
          <span className="flex items-center justify-between rounded-xl bg-muted px-3 py-2 text-xs">
            <span className="text-muted-foreground">Pay from</span>
            <span className="font-medium">Checking •• 2231</span>
          </span>
          <span className="flex h-11 items-center justify-center rounded-xl bg-blue-500 text-sm font-medium text-white">
            Pay $46.50
          </span>
          <span className="text-center text-xs text-muted-foreground">Decline</span>
        </motion.div>
      ) : (
        <motion.div
          key="idle"
          exit={{ opacity: 0 }}
          className="flex flex-col gap-3"
        >
          <span className="flex flex-col gap-1 rounded-2xl bg-muted p-4">
            <span className="text-xs text-muted-foreground">Balance</span>
            <span className="text-2xl font-semibold tracking-tight tabular-nums">$3,214.08</span>
          </span>
          <span className="text-xs font-medium">No new requests</span>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

// Bills

const week = [
  { day: "M", date: 14 },
  { day: "T", date: 15 },
  { day: "W", date: 16 },
  { day: "T", date: 17 },
  { day: "F", date: 18 },
  { day: "S", date: 19 },
  { day: "S", date: 20 },
];

const upcoming = [
  { name: "Netflix", date: "Nov 22", amount: "$15.99", icon: Tv, tone: "bg-orange-400/15 text-orange-400" },
  { name: "Electricity", date: "Nov 24", amount: "$84.20", icon: Zap, tone: "bg-amber-300/20 text-orange-400" },
  { name: "Gym", date: "Nov 27", amount: "$39.00", icon: Dumbbell, tone: "bg-teal-400/15 text-teal-400" },
];

// Days left on rent for each step of the scroll
export const RENT_DAYS = [5, 3, 1, 0];

const BillsScreen = ({ sub }: { sub: number }) => {
  const days = RENT_DAYS[Math.min(sub, RENT_DAYS.length - 1)];
  const today = 19 - days;
  const paid = days === 0;

  return (
    <div className="flex flex-col gap-3.5 px-5">
      <ScreenHeader
        title="Bills"
        right={<span className="text-xs text-muted-foreground">$1,989 left in Nov</span>}
      />

      <div className="grid grid-cols-7 gap-1 text-center">
        {week.map((item) => {
          const isToday = item.date === today;
          const isDue = item.date === 19;

          return (
            <span
              key={item.date}
              className={cn(
                "flex flex-col items-center gap-1 rounded-xl py-1.5 text-xs transition-colors duration-300",
                isToday ? "bg-foreground text-background" : "text-muted-foreground",
              )}
            >
              {item.day}
              <span className={cn("font-semibold", !isToday && "text-foreground")}>{item.date}</span>
              <span className={cn("size-1 rounded-full", isDue ? (paid ? "bg-teal-400" : "bg-orange-400") : "bg-transparent")} />
            </span>
          );
        })}
      </div>

      <div
        className={cn(
          "flex flex-col gap-3 rounded-2xl border p-4 transition-colors duration-500",
          paid ? "border-teal-400/40 bg-teal-400/10" : "border-border",
        )}
      >
        <span className="flex items-center gap-3">
          <Tile icon={House} tone="bg-blue-500/15 text-blue-500" />
          <span className="flex flex-1 flex-col leading-tight">
            <span className="text-sm font-semibold">Rent</span>
            <span className="text-xs text-muted-foreground">Parkside Homes · Nov 19</span>
          </span>
          <span className="text-sm font-semibold tabular-nums">$1,850</span>
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={days}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
              paid ? "bg-teal-400/20 text-teal-400" : days <= 1 ? "bg-orange-400/15 text-orange-400" : "bg-amber-300/20 text-orange-400",
            )}
          >
            {paid ? <Check aria-hidden className="size-3" /> : null}
            {paid ? "Paid by autopay" : days === 1 ? "Due tomorrow" : `Due in ${days} days`}
          </motion.span>
        </AnimatePresence>
        <span className="flex items-center justify-between border-t border-border pt-3 text-xs">
          <span>Autopay from Checking</span>
          <Toggle on />
        </span>
      </div>

      <div className="flex flex-col gap-2.5">
        <span className="text-xs font-medium">Coming up</span>
        {upcoming.map((bill) => (
          <span key={bill.name} className="flex items-center gap-3">
            <Tile icon={bill.icon} tone={bill.tone} />
            <span className="flex flex-1 flex-col leading-tight">
              <span className="text-sm font-medium">{bill.name}</span>
              <span className="text-xs text-muted-foreground">{bill.date}</span>
            </span>
            <span className="text-sm font-medium tabular-nums">{bill.amount}</span>
          </span>
        ))}
      </div>
    </div>
  );
};

const screens: Record<ScreenId, (props: { sub: number }) => ReactNode> = {
  home: HomeScreen,
  insights: InsightsScreen,
  goals: GoalsScreen,
  split: SplitScreen,
  friend: FriendScreen,
  bills: BillsScreen,
};

export const SCREEN_TAB: Record<ScreenId, TabId> = {
  home: "home",
  insights: "insights",
  goals: "goals",
  split: "pay",
  friend: "home",
  bills: "bills",
};

// The island notification for a screen at a given step, if any
export const islandFor = (screen: ScreenId, sub: number): IslandNote | null => {
  if (screen === "goals" && sub >= 3)
    return { id: "goal", icon: Trophy, tone: "bg-amber-300", title: "Goal reached", detail: "Trip to Japan is fully funded" };
  if (screen === "friend" && sub === 1)
    return { id: "request", icon: Users, tone: "bg-sky-400", title: "Jenny requested $46.50", detail: "Dinner at Nori" };
  if (screen === "bills" && sub === 2)
    return { id: "rent", icon: Bell, tone: "bg-orange-400", title: "Rent due tomorrow", detail: "Autopay is on, you're covered" };
  if (screen === "insights" && sub >= 3)
    return { id: "budget", icon: Flame, tone: "bg-amber-300", title: "Dining at 80%", detail: "$96 left this month" };
  return null;
};

// Swaps screens with a short slide in the direction of travel
export const Screen = ({ screen, sub }: { screen: ScreenId; sub: number }) => {
  const Current = screens[screen];

  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.div
        key={screen}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0, transition: { type: "spring", stiffness: 260, damping: 30 } }}
        exit={{ opacity: 0, x: -40, transition: { duration: 0.15 } }}
        className="absolute inset-0"
      >
        <Current sub={sub} />
      </motion.div>
    </AnimatePresence>
  );
};

// Icons the fan out cards use, kept here so all app art lives in one file
export const ACCOUNT_CARDS: {
  title: string;
  detail: string;
  icon: LucideIcon;
  tone: string;
}[] = [
  { title: "Chase Checking", detail: "$8,240.18", icon: Landmark, tone: "bg-blue-500/15 text-blue-500" },
  { title: "High yield savings", detail: "$3,900 · 4.1% APY", icon: PiggyBank, tone: "bg-teal-400/15 text-teal-400" },
  { title: "Visa Signature", detail: "•• 4021 · $340 due", icon: CreditCard, tone: "bg-orange-400/15 text-orange-400" },
  { title: "Investments", detail: "$14,200 · +8.2%", icon: TrendingUp, tone: "bg-sky-400/15 text-sky-400" },
  { title: "Crypto wallet", detail: "0.12 BTC", icon: Bitcoin, tone: "bg-amber-300/20 text-orange-400" },
  { title: "Bills this week", detail: "3 due · $1,950", icon: ReceiptText, tone: "bg-muted text-foreground" },
];

