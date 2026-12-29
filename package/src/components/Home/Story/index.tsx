"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "motion/react";
import {
  ArrowDownLeft,
  CalendarClock,
  Flame,
  MessageCircle,
  PiggyBank,
  Sparkles,
  Star,
  TrendingUp,
  Trophy,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { STEPS } from "@/components/Home/Story/data";
import Phone from "@/components/CommonComponents/Phone";
import {
  ACCOUNT_CARDS,
  RENT_DAYS,
  SCREEN_TAB,
  Screen,
  islandFor,
  type ScreenId,
} from "@/components/CommonComponents/Phone/screens";
import { ScanCode, StoreButton } from "@/components/CommonComponents/StoreButtons";
import { Eyebrow } from "@/components/CommonComponents/Section";

// The full color used by the bills step and the call to action: blue-500 deepened
// with gray-950 so white text keeps AA contrast. Spelled out because it is mixed inline
export const DEEP_BLUE =
  "color-mix(in oklch, oklch(62.3% 0.214 259.815) 70%, oklch(13% 0.028 261.692))";

const PHONE_W = 320;
const PHONE_H = (PHONE_W * 19) / 9;
// Space the fixed navbar takes at the top of the stage
const NAV_H = 80;

/**
 * The scroll story, measured in screen heights scrolled (u). The phone stays
 * pinned while u runs from 0 to END, and every move and swap happens at these marks.
 */
const END = 8.4;
const T = {
  heroOut: [0.08, 0.5, 0.5, 0.5],
  accounts: [0.55, 0.9, 1.6, 1.9],
  fan: [0.7, 1.15, 1.6, 1.9],
  insights: [2.1, 2.4, 3.3, 3.55],
  insightsSubs: [2.4, 2.62, 2.84],
  goals: [3.7, 4.0, 4.9, 5.15],
  goalsSubs: [4.0, 4.22, 4.44],
  split: [5.3, 5.6, 6.5, 6.75],
  splitSubs: [5.65, 6.0, 6.3],
  color: [6.45, 6.95],
  bills: [6.95, 7.25, END + 1, END + 2],
  billsSubs: [7.35, 7.7, 8.05],
} as const;

type Range = readonly [number, number, number, number];

const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
// 0 before a, 1 after b, eased between
const ramp = (value: number, a: number, b: number) => ease(clamp01((value - a) / (b - a)));
// Fades in over [a, b] and out over [c, d]
const span = (value: number, [a, b, c, d]: Range) => ramp(value, a, b) * (1 - ramp(value, c, d));
// Eased path through [u, value] points
const track = (value: number, points: [number, number][]) => {
  if (value <= points[0][0]) return points[0][1];
  for (let i = 0; i < points.length - 1; i++) {
    const [a, from] = points[i];
    const [b, to] = points[i + 1];
    if (value <= b) return from + (to - from) * ramp(value, a, b);
  }
  return points[points.length - 1][1];
};
const passed = (value: number, marks: readonly number[]) => marks.filter((mark) => value >= mark).length;

type Frame = { screen: ScreenId; sub: number };

const frameAt = (u: number): Frame => {
  if (u < 2.05) return { screen: "home", sub: 0 };
  if (u < 3.65) return { screen: "insights", sub: passed(u, T.insightsSubs) };
  if (u < 5.25) return { screen: "goals", sub: passed(u, T.goalsSubs) };
  if (u < 6.85) return { screen: "split", sub: passed(u, T.splitSubs) };
  return { screen: "bills", sub: passed(u, T.billsSubs) };
};

type Layout = {
  vw: number;
  vh: number;
  // Phone scale that fits the screen height
  s: number;
  // Distance from the screen middle to the left or right column middle
  side: number;
  // Phone center offset while it sits under the hero copy
  heroY: number;
  // Top edge of the phone in the hero, in stage pixels
  heroTop: number;
};

// On the split step Linda's phone tucks in behind Jenny's, showing about half of it
const splitGap = (l: Layout) => PHONE_W * l.s * 0.62;

// Where Jenny's phone stands on the split step, nudged left to make room.
// The pair is centered a little left of the right column so Linda's phone stays inside the container
const splitX = (l: Layout) => l.side - splitGap(l) / 2 - 64;

const fallbackLayout: Layout = { vw: 1440, vh: 900, s: 1, side: 320, heroY: 300, heroTop: 420 };

// Phone A path in [u, value] points, built from the measured layout
const phoneA = (u: number, l: Layout) => {
  const splitXA = splitX(l);
  const x = track(u, [
    [0, 0],
    [1.8, 0],
    [2.3, -l.side],
    [3.4, -l.side],
    [3.9, l.side],
    [5.0, l.side],
    [5.5, splitXA],
    [6.6, splitXA],
    [7.1, l.side],
  ]);
  const y = track(u, [
    [0, l.heroY],
    [1.8, l.heroY],
    [2.3, 0],
  ]);
  const rotate = track(u, [
    [0, 0],
    [1.8, 0],
    [2.05, -6],
    [2.3, 0],
    [3.4, 0],
    [3.65, 6],
    [3.9, 0],
    [5.0, 0],
    [5.5, -3],
    [6.6, -3],
    [6.85, 4],
    [7.1, 0],
  ]);
  const scale = track(u, [
    [0, 1],
    [5.0, 1],
    [5.5, 0.94],
    [6.6, 0.94],
    [7.1, 1],
  ]);
  return { x, y, rotate, scale: scale * l.s };
};

// Phone B is Linda's, it only joins for the split step
const phoneB = (u: number, l: Layout) => {
  const scale = 0.8 * l.s;
  // Behind phone A, sticking out on the right, kept clear of the screen edge
  const parked = Math.min(splitX(l) + splitGap(l), l.vw / 2 - 48 - (PHONE_W * scale) / 2);
  const offscreen = l.vw / 2 + PHONE_W;
  const x = track(u, [
    [5.0, offscreen],
    [5.5, parked],
    [6.5, parked],
    [6.85, offscreen],
  ]);
  const rotate = track(u, [
    [5.0, 18],
    [5.5, 8],
    [6.5, 8],
    [6.85, 18],
  ]);
  return { x, y: -24, rotate, scale };
};

// Measures the stage and the hero copy so the phone always lands below the headline
const useStageLayout = (
  stageRef: React.RefObject<HTMLDivElement | null>,
  copyRef: React.RefObject<HTMLDivElement | null>,
) => {
  const [layout, setLayout] = useState<Layout>(fallbackLayout);

  useEffect(() => {
    const stage = stageRef.current;
    const copy = copyRef.current;
    if (!stage || !copy) return undefined;

    const measure = () => {
      const vw = stage.clientWidth;
      const vh = stage.clientHeight;
      const s = Math.min(Math.max((vh - NAV_H - 56) / PHONE_H, 0.6), 1);
      // A little wider than a quarter, so callouts fit between the phone and the copy
      const side = Math.min(vw, 1280) / 4 + 32;
      // Keep at least 280px of phone on screen on short laptops
      const heroTop = Math.min(copy.offsetTop + copy.offsetHeight + 40, vh - 280);
      const center = vh / 2 + NAV_H / 2;
      const heroY = heroTop + (PHONE_H * s) / 2 - center;
      setLayout({ vw, vh, s, side, heroY, heroTop });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(copy);
    return () => observer.disconnect();
  }, [copyRef, stageRef]);

  return layout;
};

// A heading whose words come out of a blur one after another as you scroll
const ScrollWords = ({ text, u, range, className }: { text: string; u: MotionValue<number>; range: Range; className?: string }) => {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, index) => (
        <ScrollWord key={`${word}-${index}`} word={word} index={index} count={words.length} u={u} range={range} />
      ))}
    </span>
  );
};

const ScrollWord = ({ word, index, count, u, range }: { word: string; index: number; count: number; u: MotionValue<number>; range: Range }) => {
  const [a, b] = range;
  const step = ((b - a) * 0.7) / Math.max(count, 1);
  const start = a + index * step;
  const opacity = useTransform(u, (v) => 0.12 + 0.88 * ramp(v, start, start + (b - a) * 0.3));
  const filter = useTransform(opacity, (o) => `blur(${(1 - o) * 8}px)`);

  return (
    <>
      <motion.span style={{ opacity, filter }} className="inline-block">
        {word}
      </motion.span>{" "}
    </>
  );
};

// Text block of one step, fading and rising in and out with its range
const StepCopy = ({
  u,
  range,
  children,
  className,
}: {
  u: MotionValue<number>;
  range: Range;
  children: ReactNode;
  className?: string;
}) => {
  const opacity = useTransform(u, (v) => span(v, range));
  const y = useTransform(u, (v) => (1 - ramp(v, range[0], range[1])) * 40 - ramp(v, range[2], range[3]) * 40);
  const filter = useTransform(opacity, (o) => `blur(${(1 - o) * 10}px)`);
  const visibility = useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"));

  return (
    <motion.div style={{ opacity, y, filter, visibility }} className={className}>
      {children}
    </motion.div>
  );
};

// A small card that pops out beside the phone at one point of the scroll
const Callout = ({
  u,
  at,
  until,
  icon: Icon,
  tone,
  title,
  detail,
  side,
  className,
}: {
  u: MotionValue<number>;
  at: number;
  until: number;
  icon: LucideIcon;
  tone: string;
  title: string;
  detail: string;
  side: "left" | "right";
  className?: string;
}) => {
  const p = useTransform(u, (v) => ramp(v, at, at + 0.14) * (1 - ramp(v, until, until + 0.2)));
  const x = useTransform(p, (v) => (1 - v) * (side === "right" ? -40 : 40));
  const scale = useTransform(p, (v) => 0.85 + v * 0.15);

  return (
    <motion.div
      style={{ opacity: p, x, scale }}
      className={cn(
        "absolute flex w-56 items-center gap-3 rounded-2xl border border-border bg-background/95 p-3 backdrop-blur-md",
        side === "right" ? "left-full ml-4" : "right-full mr-4",
        className,
      )}
    >
      <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl", tone)}>
        <Icon aria-hidden className="size-4" />
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="text-sm font-medium">{title}</span>
        <span className="text-xs text-pretty text-muted-foreground">{detail}</span>
      </span>
    </motion.div>
  );
};

// The account cards that fan out from behind the phone on the first step
const FAN_SPOTS = [
  { x: -1, y: 0.16, lean: -14 },
  { x: -1.12, y: 0.4, lean: 18 },
  { x: -0.96, y: 0.64, lean: -8 },
  { x: 1, y: 0.12, lean: 10 },
  { x: 1.1, y: 0.38, lean: -16 },
  { x: 0.98, y: 0.62, lean: 12 },
];

const FanCard = ({
  u,
  index,
  visible,
}: {
  u: MotionValue<number>;
  index: number;
  // Height of the phone that is on screen, in phone pixels, the cards stay inside it
  visible: number;
}) => {
  const card = ACCOUNT_CARDS[index];
  const spot = FAN_SPOTS[index];
  const [inA, inB, outA, outB] = T.fan;
  const delay = (index % 3) * 0.06;
  const p = useTransform(u, (v) => ramp(v, inA + delay, inB + delay) * (1 - ramp(v, outA + delay * 0.5, outB)));
  const reach = PHONE_W / 2 + 150;
  const x = useTransform(p, (v) => v * spot.x * reach);
  const y = useTransform(p, (v) => -PHONE_H / 2 + 60 + spot.y * Math.max(visible - 120, 200) * v + (1 - v) * 120);
  const rotate = useTransform(p, (v) => (1 - v) * spot.lean);
  const scale = useTransform(p, (v) => 0.6 + v * 0.4);

  return (
    <motion.div
      style={{ x, y, rotate, scale, opacity: p }}
      className="absolute top-1/2 left-1/2 -z-10 -ml-28 flex w-56 items-center gap-3 rounded-2xl border border-border bg-background p-3"
    >
      <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl", card.tone)}>
        <card.icon aria-hidden className="size-4" />
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="truncate text-sm font-medium">{card.title}</span>
        <span className="truncate text-xs text-muted-foreground">{card.detail}</span>
      </span>
    </motion.div>
  );
};

const heroFloats = [
  { icon: ArrowDownLeft, tone: "bg-teal-400/15 text-teal-400", title: "Payment received", detail: "+$1,250 from Albert", className: "-right-20 top-16", depth: 28 },
  { icon: MessageCircle, tone: "bg-orange-400/15 text-orange-400", title: "Split the dinner?", detail: "Linda sent a request", className: "-right-24 top-72", depth: 40 },
  { icon: PiggyBank, tone: "bg-sky-400/15 text-sky-400", title: "Japan fund 80%", detail: "$600 to go", className: "-left-24 top-44", depth: 18 },
];

const HeroFloat = ({
  item,
  mx,
  my,
  fade,
  delay,
}: {
  item: (typeof heroFloats)[number];
  mx: MotionValue<number>;
  my: MotionValue<number>;
  fade: MotionValue<number>;
  delay: number;
}) => {
  const reduced = useReducedMotion() ?? false;
  const x = useTransform(mx, (v) => v * item.depth);
  const y = useTransform(my, (v) => v * item.depth);

  return (
    <motion.div style={{ x, y, opacity: fade }} className={cn("absolute z-30", item.className)}>
      <motion.div
        initial={{ opacity: 0, scale: 0.6, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 140, damping: 16, delay }}
      >
        <motion.div
          animate={reduced ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 4 + delay * 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-3 rounded-2xl border border-border bg-background/90 p-3 pe-4 backdrop-blur-md"
        >
          <span className={cn("flex size-9 items-center justify-center rounded-xl", item.tone)}>
            <item.icon aria-hidden className="size-4" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-medium whitespace-nowrap">{item.title}</span>
            <span className="text-xs whitespace-nowrap text-muted-foreground">{item.detail}</span>
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { type: "spring", stiffness: 100, damping: 20 } },
};

const stats = [
  { value: "2M+", label: "downloads" },
  { value: "4.9", label: "App Store rating", star: true },
];

const HeroCopy = ({ as: Heading = "h1" }: { as?: "h1" | "h2" }) => (
  <motion.div variants={container} initial="hidden" animate="show" className="flex max-w-3xl flex-col items-center gap-6 text-center">
    <motion.div variants={rise}>
      <Badge variant="outline" className="h-auto gap-2 rounded-full border-border bg-background py-1.5 pr-3 pl-2 text-sm font-normal">
        <span className="flex items-center gap-1 rounded-full bg-blue-500 px-2 py-0.5 text-xs font-medium text-white">
          <Sparkles aria-hidden className="size-3" />
          New
        </span>
        Shared budgets are here
      </Badge>
    </motion.div>
    <motion.div variants={rise}>
      <Heading className="text-5xl leading-none font-semibold tracking-tight text-balance xl:text-6xl">
        Your money, in one calm app.
      </Heading>
    </motion.div>
    <motion.p variants={rise} className="max-w-xl text-lg text-pretty text-muted-foreground">
      See every account, set goals that stick and get a nudge before a bill sneaks up on you. Free to start, no credit card.
    </motion.p>
  </motion.div>
);

const Stats = ({ className }: { className?: string }) => (
  <dl className={cn("flex gap-8", className)}>
    {stats.map((stat) => (
      <div key={stat.label} className="flex flex-col gap-0.5">
        <dt className="sr-only">{stat.label}</dt>
        <dd className="flex items-center gap-1 text-2xl font-semibold tracking-tight">
          {stat.value}
          {stat.star ? <Star aria-hidden className="size-4 fill-amber-300 text-amber-300" /> : null}
        </dd>
        <dd aria-hidden className="text-xs whitespace-nowrap text-muted-foreground">
          {stat.label}
        </dd>
      </div>
    ))}
  </dl>
);

// Big countdown card of the bills step
const RentCountdown = ({ sub, inverse }: { sub: number; inverse?: boolean }) => {
  const days = RENT_DAYS[Math.min(sub, RENT_DAYS.length - 1)];
  const label = days === 0 ? "Paid on time" : days === 1 ? "Tomorrow" : `${days} days`;

  return (
    <div
      className={cn(
        "flex w-full max-w-sm flex-col gap-4 rounded-3xl border p-5",
        inverse ? "border-white/15 bg-white/10 text-white" : "border-border bg-background",
      )}
    >
      <span className={cn("flex items-center justify-between text-sm", inverse ? "text-white/85" : "text-muted-foreground")}>
        <span className="flex items-center gap-2">
          <CalendarClock aria-hidden className="size-4" />
          Rent due
        </span>
        <span className={cn("rounded-full px-2 py-0.5 text-xs", inverse ? "bg-white/15 text-white" : "bg-muted text-foreground")}>
          Autopay on
        </span>
      </span>
      <motion.span
        key={label}
        initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ type: "spring", stiffness: 160, damping: 20 }}
        className={cn("text-5xl font-semibold tracking-tight", days === 0 && "text-teal-400")}
      >
        {label}
      </motion.span>
      <span className={cn("flex items-center justify-between text-sm", inverse ? "text-white/85" : "text-muted-foreground")}>
        <span>Parkside Homes</span>
        <span className="font-medium tabular-nums">$1,850.00</span>
      </span>
    </div>
  );
};


const DOCK_GAP = 12;
// Gap from the bottom of the screen to the dock row
const DOCK_BOTTOM = 32;
const BUTTON_H = 56;

/**
 * The two store buttons. In the hero they stand on each side of the phone, and
 * as you scroll they slide together into one row at the bottom of the screen,
 * then leave with the first step.
 */
const StoreDock = ({ u, layout }: { u: MotionValue<number>; layout: Layout }) => {
  const appleRef = useRef<HTMLDivElement>(null);
  const googleRef = useRef<HTMLDivElement>(null);
  const [widths, setWidths] = useState({ apple: 180, google: 190 });

  useEffect(() => {
    const apple = appleRef.current;
    const google = googleRef.current;
    if (!apple || !google) return undefined;
    const measure = () => setWidths({ apple: apple.offsetWidth, google: google.offsetWidth });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(apple);
    observer.observe(google);
    return () => observer.disconnect();
  }, []);

  // Positions come from the measured layout and button widths. They live in a ref
  // and a version value is bumped on change, so the buttons move without a scroll
  const dock = (() => {
    const edge = Math.max((layout.vw - 1280) / 2, 0) + 32;
    const total = widths.apple + DOCK_GAP + widths.google;
    const dockLeft = layout.vw / 2 - total / 2;
    return {
      total,
      dockLeft,
      dockY: layout.vh - BUTTON_H - DOCK_BOTTOM,
      heroY: layout.heroTop + 48,
      appleFrom: edge,
      appleTo: dockLeft,
      googleFrom: layout.vw - edge - widths.google,
      googleTo: dockLeft + widths.apple + DOCK_GAP,
    };
  })();
  const dockRef = useRef(dock);
  dockRef.current = dock;
  const version = useMotionValue(0);
  useEffect(() => {
    version.set(version.get() + 1);
  }, [layout, widths, version]);

  const move = useTransform(u, (v) => ramp(v, 0.08, 0.6));
  const leave = useTransform(u, (v) => 1 - ramp(v, T.accounts[2], T.accounts[3]));
  const appleX = useTransform([move, version], ([p]) => {
    const d = dockRef.current;
    return d.appleFrom + (d.appleTo - d.appleFrom) * (p as number);
  });
  const googleX = useTransform([move, version], ([p]) => {
    const d = dockRef.current;
    return d.googleFrom + (d.googleTo - d.googleFrom) * (p as number);
  });
  const y = useTransform([move, version], ([p]) => {
    const d = dockRef.current;
    return d.heroY + (d.dockY - d.heroY) * (p as number);
  });
  const pill = useTransform(move, (p) => ramp(p, 0.7, 1));
  const pointer = useTransform(leave, (o) => (o > 0.5 ? "auto" : "none"));

  return (
    <motion.div style={{ opacity: leave, pointerEvents: pointer }} className="absolute inset-0 z-30 pointer-events-none">
      {/* Glass pill that gathers the pair once they meet */}
      <motion.span
        aria-hidden
        style={{ opacity: pill, left: dock.dockLeft - 8, top: dock.dockY - 8, width: dock.total + 16, height: BUTTON_H + 16 }}
        className="absolute rounded-3xl border border-border bg-background/80 backdrop-blur-md"
      />
      <motion.div
        ref={appleRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        style={{ x: appleX, y }}
        className="absolute top-0 left-0"
      >
        <StoreButton store="apple" />
      </motion.div>
      <motion.div
        ref={googleRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        style={{ x: googleX, y }}
        className="absolute top-0 left-0"
      >
        <StoreButton store="google" />
      </motion.div>
    </motion.div>
  );
};

/**
 * Laptop and up: the stage is pinned while you scroll, the phone stays on screen
 * and moves between the steps while the copy, cards and app screen change.
 */
const PinnedStory = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const layout = useStageLayout(stageRef, copyRef);
  const layoutRef = useRef(layout);
  layoutRef.current = layout;

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const u = useTransform(scrollYProgress, (p) => p * END);

  // Bumped when the layout changes so the phone paths recompute without a scroll
  const version = useMotionValue(0);
  useEffect(() => {
    version.set(version.get() + 1);
  }, [layout, version]);

  const aX = useTransform([u, version], ([v]) => phoneA(v as number, layoutRef.current).x);
  const aY = useTransform([u, version], ([v]) => phoneA(v as number, layoutRef.current).y);
  const aRotate = useTransform([u, version], ([v]) => phoneA(v as number, layoutRef.current).rotate);
  const aScale = useTransform([u, version], ([v]) => phoneA(v as number, layoutRef.current).scale);
  const bX = useTransform([u, version], ([v]) => phoneB(v as number, layoutRef.current).x);
  const bRotate = useTransform([u, version], ([v]) => phoneB(v as number, layoutRef.current).rotate);
  const bScale = useTransform([u, version], ([v]) => phoneB(v as number, layoutRef.current).scale);
  const bOpacity = useTransform(u, (v) => ramp(v, 5.0, 5.2) * (1 - ramp(v, 6.6, 6.85)));

  const heroFade = useTransform(u, (v) => 1 - ramp(v, T.heroOut[0], T.heroOut[1]));
  const heroLift = useTransform(u, (v) => ramp(v, T.heroOut[0], T.heroOut[1]) * -60);
  const heroBlur = useTransform(heroFade, (o) => `blur(${(1 - o) * 10}px)`);
  const heroPointer = useTransform(heroFade, (o) => (o > 0.5 ? "auto" : "none"));
  // The blue drops in from the top like a curtain, its bottom edge rounded while it moves
  const colorDrop = useTransform(u, (v) => ramp(v, T.color[0], T.color[1]));
  const colorClip = useTransform(colorDrop, (p) => {
    const round = Math.sin(p * Math.PI) * 64;
    return `inset(0 0 ${(1 - p) * 100}% 0 round 0 0 ${round}px ${round}px)`;
  });
  // Hidden until it starts, so the navbar only sees it once it is really there
  const colorShown = useTransform(colorDrop, (p) => (p > 0.001 ? 1 : 0));

  // Cursor tilt and parallax, only felt while the hero is up
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const mx = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const my = useSpring(pointerY, { stiffness: 120, damping: 20 });
  const tiltY = useTransform([mx, heroFade], ([x, f]) => (x as number) * 12 * (f as number));
  const tiltX = useTransform([my, heroFade], ([y, f]) => (y as number) * -9 * (f as number));
  const nameX = useTransform(mx, (v) => v * -28);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };
  const handleLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const [frame, setFrame] = useState<Frame>({ screen: "home", sub: 0 });
  useMotionValueEvent(u, "change", (v) => {
    const next = frameAt(v);
    setFrame((prev) => (prev.screen === next.screen && prev.sub === next.sub ? prev : next));
  });

  const friendSub = frame.screen === "split" ? frame.sub : frame.screen === "bills" ? 3 : 0;
  // Phone pixels of the hero phone that fit on screen, the fan cards stay inside it
  const visible = (layout.vh - layout.heroTop) / layout.s;

  return (
    <section
      ref={sectionRef}
      style={{ height: `${(END + 1) * 100}vh` }}
      className="relative hidden lg:block lg:motion-reduce:hidden"
    >
      {/* Where the Features link lands: the first step, just after the hero */}
      <span id="features" aria-hidden style={{ top: `${T.accounts[1] * 100}vh` }} className="absolute" />
      <div
        ref={stageRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className="sticky top-0 isolate h-screen overflow-hidden"
      >
        {/* Full color backdrop of the bills step */}
        <motion.div aria-hidden data-nav-inverse style={{ clipPath: colorClip, opacity: colorShown, background: DEEP_BLUE }} className="absolute inset-0 -z-10">
          <div
            style={{
              backgroundImage:
                "linear-gradient(oklch(100% 0 0 / 0.06) 1px, transparent 1px), linear-gradient(90deg, oklch(100% 0 0 / 0.06) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage: "radial-gradient(ellipse 70% 70% at 70% 50%, black, transparent)",
              WebkitMaskImage: "radial-gradient(ellipse 70% 70% at 70% 50%, black, transparent)",
            }}
            className="absolute inset-0"
          />
        </motion.div>

        {/* Soft grid behind the hero */}
        <motion.div
          aria-hidden
          style={{
            opacity: heroFade,
            backgroundImage:
              "linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 55% 60% at 50% 60%, black, transparent)",
            WebkitMaskImage: "radial-gradient(ellipse 55% 60% at 50% 60%, black, transparent)",
          }}
          className="absolute inset-0 -z-10"
        />

        {/* The app name huge in the back */}
        <motion.p
          aria-hidden
          style={{ x: nameX, opacity: heroFade, top: layout.heroTop + 40, fontSize: "clamp(7rem, 22vw, 22rem)" }}
          className="pointer-events-none absolute inset-x-0 -z-10 text-center leading-none font-semibold tracking-tighter text-foreground/5 select-none"
        >
          Coinly
        </motion.p>

        {/* Hero copy, measured so the phone lands below it */}
        <div ref={copyRef} className="absolute inset-x-0 top-26 z-10 flex justify-center px-8">
          <motion.div style={{ opacity: heroFade, y: heroLift, filter: heroBlur, pointerEvents: heroPointer }}>
            <HeroCopy />
          </motion.div>
        </div>

        {/* Hero sides: a store on each side of the phone */}
        <motion.div
          style={{ opacity: heroFade, y: heroLift, top: layout.heroTop + 48, pointerEvents: heroPointer }}
          className="absolute inset-x-0 z-10 mx-auto grid max-w-7xl grid-cols-3 px-8"
        >
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 90, damping: 18, delay: 0.6 }}
            className="flex flex-col items-start gap-6 pt-20"
          >
            <ScanCode />
          </motion.div>
          <span />
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 90, damping: 18, delay: 0.7 }}
            className="flex flex-col items-end gap-6 pt-20"
          >
            <Stats />
          </motion.div>
        </motion.div>

        <StoreDock u={u} layout={layout} />

        {/* Step 1 copy sits where the hero copy was */}
        <div className="pointer-events-none absolute inset-x-0 top-26 z-10 flex justify-center px-8">
          <StepCopy u={u} range={T.accounts} className="flex max-w-3xl flex-col items-center gap-5 text-center">
            <Eyebrow>{STEPS.accounts.eyebrow}</Eyebrow>
            <h2 className="text-5xl leading-none font-semibold tracking-tight text-balance xl:text-6xl">
              <ScrollWords text={STEPS.accounts.title} u={u} range={T.accounts} />
            </h2>
            <p className="max-w-xl text-lg text-pretty text-muted-foreground">{STEPS.accounts.body}</p>
          </StepCopy>
        </div>

        {/* Side copy of the later steps */}
        <div
          className="pointer-events-none absolute inset-0 z-10 mx-auto grid max-w-7xl grid-cols-2 items-center gap-16 px-8 pt-20"
        >
          <div className="relative col-start-2 row-start-1 pl-16">
            <StepCopy u={u} range={T.insights} className="flex max-w-md flex-col gap-5">
              <Eyebrow>{STEPS.insights.eyebrow}</Eyebrow>
              <h2 className="text-5xl leading-none font-semibold tracking-tight text-balance">
                <ScrollWords text={STEPS.insights.title} u={u} range={T.insights} />
              </h2>
              <p className="text-lg text-pretty text-muted-foreground">{STEPS.insights.body}</p>
            </StepCopy>
          </div>
          <div className="relative col-start-1 row-start-1">
            <StepCopy u={u} range={T.goals} className="flex max-w-md flex-col gap-5">
              <Eyebrow>{STEPS.goals.eyebrow}</Eyebrow>
              <h2 className="text-5xl leading-none font-semibold tracking-tight text-balance">
                <ScrollWords text={STEPS.goals.title} u={u} range={T.goals} />
              </h2>
              <p className="text-lg text-pretty text-muted-foreground">{STEPS.goals.body}</p>
            </StepCopy>
          </div>
          <div className="relative col-start-1 row-start-1">
            <StepCopy u={u} range={T.split} className="flex max-w-md flex-col gap-5">
              <Eyebrow>{STEPS.split.eyebrow}</Eyebrow>
              <h2 className="text-5xl leading-none font-semibold tracking-tight text-balance">
                <ScrollWords text={STEPS.split.title} u={u} range={T.split} />
              </h2>
              <p className="text-lg text-pretty text-muted-foreground">{STEPS.split.body}</p>
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="flex size-6 items-center justify-center rounded-full bg-teal-400/15 text-teal-400">
                  <Wallet aria-hidden className="size-3.5" />
                </span>
                Friends without Coinly can pay with any card
              </span>
            </StepCopy>
          </div>
          <div className="relative col-start-1 row-start-1">
            <StepCopy u={u} range={T.bills} className="flex max-w-md flex-col gap-6 text-white">
              <Eyebrow className="border-white/20 bg-white/10 text-white">{STEPS.bills.eyebrow}</Eyebrow>
              <h2 className="text-5xl leading-none font-semibold tracking-tight text-balance">
                <ScrollWords text={STEPS.bills.title} u={u} range={T.bills} />
              </h2>
              <p className="text-lg text-pretty text-white/85">{STEPS.bills.body}</p>
              <RentCountdown sub={frame.screen === "bills" ? frame.sub : 0} inverse />
            </StepCopy>
          </div>
        </div>

        {/* The phones, centered on the stage and moved by the scroll */}
        <div style={{ top: `calc(50% + ${NAV_H / 2}px)` }} className="absolute left-1/2 z-20">
          <motion.div style={{ x: bX, y: -24, rotate: bRotate, scale: bScale, opacity: bOpacity }} className="absolute top-0 left-0">
            <div className="-translate-x-1/2 -translate-y-1/2">
              <Phone tab={SCREEN_TAB.friend} note={islandFor("friend", friendSub)}>
                <Screen screen="friend" sub={friendSub} />
              </Phone>
            </div>
          </motion.div>

          <motion.div style={{ x: aX, y: aY, rotate: aRotate, scale: aScale }} className="absolute top-0 left-0">
            <div className="relative -translate-x-1/2 -translate-y-1/2 perspective-distant">
              {ACCOUNT_CARDS.map((card, index) => (
                <FanCard key={card.title} u={u} index={index} visible={visible} />
              ))}

              {heroFloats.map((item, index) => (
                <HeroFloat key={item.title} item={item} mx={mx} my={my} fade={heroFade} delay={0.8 + index * 0.2} />
              ))}

              <Callout u={u} at={T.insightsSubs[0]} until={T.insights[2]} side="right" className="top-24" icon={TrendingUp} tone="bg-orange-400/15 text-orange-400" title="Spending up 12%" detail="Compared with October, mostly dining" />
              <Callout u={u} at={T.insightsSubs[1]} until={T.insights[2]} side="right" className="top-60" icon={Sparkles} tone="bg-blue-500/15 text-blue-500" title="214 purchases sorted" detail="No tagging, no spreadsheets" />
              <Callout u={u} at={T.insightsSubs[2]} until={T.insights[2]} side="right" className="top-96" icon={Flame} tone="bg-amber-300/20 text-orange-400" title="Budget alert" detail="Dining at 80% with 16 days left" />

              <Callout u={u} at={T.goalsSubs[0]} until={T.goals[2]} side="left" className="top-24" icon={PiggyBank} tone="bg-teal-400/15 text-teal-400" title="+$4.60 in round ups" detail="Spare change from 9 purchases" />
              <Callout u={u} at={T.goalsSubs[1]} until={T.goals[2]} side="left" className="top-60" icon={Wallet} tone="bg-blue-500/15 text-blue-500" title="Payday rule ran" detail="+$420 moved before you saw it" />
              <Callout u={u} at={T.goalsSubs[2]} until={T.goals[2]} side="left" className="top-96" icon={Trophy} tone="bg-amber-300/20 text-orange-400" title="Goal reached" detail="Japan funded in 7 months" />

              <motion.div data-coin-target style={{ rotateX: tiltX, rotateY: tiltY }} className="transform-3d">
                <Phone tab={SCREEN_TAB[frame.screen]} note={islandFor(frame.screen, frame.sub)}>
                  <Screen screen={frame.screen} sub={frame.sub} />
                </Phone>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Steps through the screen states once the phone scrolls into view
const useAutoSteps = (max: number) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduced = useReducedMotion() ?? false;
  const [sub, setSub] = useState(0);

  useEffect(() => {
    if (reduced) {
      setSub(max);
      return undefined;
    }
    if (!inView || sub >= max) return undefined;
    const timer = window.setTimeout(() => setSub((current) => Math.min(current + 1, max)), 1300);
    return () => window.clearTimeout(timer);
  }, [inView, max, reduced, sub]);

  return { ref, sub };
};

const StackedStep = ({
  step,
  screen,
  max,
  flip,
  inverse,
  children,
}: {
  step: keyof typeof STEPS;
  screen: ScreenId;
  max: number;
  flip?: boolean;
  inverse?: boolean;
  children?: (sub: number) => ReactNode;
}) => {
  const { ref, sub } = useAutoSteps(max);
  const copy = STEPS[step];

  return (
    <section
      data-nav-inverse={inverse ? "" : undefined}
      style={inverse ? { background: DEEP_BLUE } : undefined}
      className={cn("px-4 py-20 sm:px-6", inverse && "text-white")}
    >
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
        <div className={cn("flex flex-col gap-5", flip && "md:order-2")}>
          <Eyebrow className={cn(inverse && "border-white/20 bg-white/10 text-white")}>{copy.eyebrow}</Eyebrow>
          <h2 className="text-4xl leading-none font-semibold tracking-tight text-balance sm:text-5xl">{copy.title}</h2>
          <p className={cn("text-lg text-pretty", inverse ? "text-white/85" : "text-muted-foreground")}>{copy.body}</p>
          {children?.(sub)}
        </div>
        <div ref={ref} className="flex justify-center">
          <Phone tab={SCREEN_TAB[screen]} note={islandFor(screen, sub)} className="w-72 sm:w-80">
            <Screen screen={screen} sub={sub} />
          </Phone>
        </div>
      </div>
    </section>
  );
};

/**
 * Phones, tablets and reduced motion: the same story as plain sections,
 * each with its own phone that plays its steps when it comes into view.
 */
const StackedStory = () => (
  <div className="lg:hidden lg:motion-reduce:block">
    <section className="relative overflow-hidden px-4 pt-28 pb-16 sm:px-6">
      <div
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
        }}
        className="absolute inset-0 -z-10"
      />
      <div className="mx-auto flex max-w-xl flex-col items-center gap-10">
        <HeroCopy />
        <div className="flex flex-wrap justify-center gap-3">
          <StoreButton store="apple" />
          <StoreButton store="google" />
        </div>
        <Phone tab="home" className="w-72 sm:w-80">
          <Screen screen="home" sub={0} />
        </Phone>
        <Stats className="justify-center" />
      </div>
    </section>

    <section id="features-stacked" className="scroll-mt-20 border-t border-border px-4 py-20 sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 text-center">
        <div className="flex max-w-xl flex-col items-center gap-5">
          <Eyebrow>{STEPS.accounts.eyebrow}</Eyebrow>
          <h2 className="text-4xl leading-none font-semibold tracking-tight text-balance sm:text-5xl">{STEPS.accounts.title}</h2>
          <p className="text-lg text-pretty text-muted-foreground">{STEPS.accounts.body}</p>
        </div>
        <div className="grid w-full gap-3 sm:grid-cols-2 md:grid-cols-3">
          {ACCOUNT_CARDS.map((card) => (
            <div key={card.title} className="flex items-center gap-3 rounded-2xl border border-border bg-background p-3 text-left">
              <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl", card.tone)}>
                <card.icon aria-hidden className="size-4" />
              </span>
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="truncate text-sm font-medium">{card.title}</span>
                <span className="truncate text-xs text-muted-foreground">{card.detail}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>

    <StackedStep step="insights" screen="insights" max={3} />
    <StackedStep step="goals" screen="goals" max={3} flip />
    <StackedStep step="split" screen="split" max={3} />
    <StackedStep step="bills" screen="bills" max={3} flip inverse>
      {(sub) => <RentCountdown sub={sub} inverse />}
    </StackedStep>
  </div>
);

const Story = () => (
  <>
    <PinnedStory />
    <StackedStory />
  </>
);

export default Story;
