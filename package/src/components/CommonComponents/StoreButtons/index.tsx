"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

// Same paths as download-03, ids renamed so they never clash on one page
const AppleIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
    <path
      d="M4.71906 15.7005C4.4033 15.491 4.12367 15.2316 3.89106 14.9325C3.63485 14.6241 3.39742 14.3005 3.18006 13.9635C2.67023 13.2163 2.27032 12.3998 1.99256 11.539C1.65906 10.539 1.49756 9.58051 1.49756 8.64301C1.49756 7.59601 1.72406 6.68201 2.16706 5.91401C2.49584 5.31402 2.97857 4.81248 3.56556 4.46101C4.13471 4.1075 4.78868 3.91404 5.45856 3.90101C5.69356 3.90168 5.94523 3.93468 6.21356 4.00001C6.40606 4.05451 6.64056 4.14051 6.92706 4.24751C7.29156 4.38801 7.49206 4.47401 7.56006 4.49501C7.77356 4.57301 7.95306 4.60701 8.09406 4.60701C8.20106 4.60701 8.35206 4.57301 8.52356 4.52101C8.62006 4.48701 8.80206 4.42701 9.06256 4.31551C9.32056 4.22151 9.52356 4.14101 9.68506 4.08101C9.93256 4.00801 10.1721 3.94051 10.3856 3.90651C10.6387 3.86677 10.8955 3.8562 11.1511 3.87501C11.5939 3.90351 12.0302 3.99735 12.4456 4.15351C13.1251 4.42701 13.6746 4.85401 14.0836 5.46101C13.9108 5.5677 13.7485 5.69058 13.5991 5.82801C13.2742 6.11659 12.9972 6.45498 12.7786 6.83051C12.4927 7.34383 12.3447 7.92247 12.3491 8.51001C12.3596 9.23151 12.5446 9.86701 12.9091 10.4165C13.1774 10.8235 13.5256 11.1717 13.9326 11.44C14.1411 11.5805 14.3206 11.677 14.4926 11.742C14.4121 11.992 14.3261 12.234 14.2246 12.474C13.9948 13.0124 13.7158 13.5285 13.3911 14.0155C13.1021 14.435 12.8756 14.7475 12.7036 14.9555C12.4356 15.273 12.1776 15.5155 11.9171 15.6845C11.6306 15.8745 11.2921 15.976 10.9481 15.976C10.7151 15.9849 10.4822 15.9567 10.2581 15.8925C10.0656 15.8275 9.87506 15.757 9.68756 15.6765C9.49271 15.5868 9.2917 15.5111 9.08606 15.45C8.57782 15.3202 8.04521 15.3193 7.53656 15.4475C7.32806 15.5075 7.12756 15.5775 6.92956 15.6635C6.65106 15.7805 6.46606 15.859 6.35906 15.8925C6.14556 15.955 5.92406 15.994 5.70006 16.007C5.35356 16.007 5.03056 15.908 4.71056 15.7075L4.71906 15.7005ZM9.28906 3.39301C8.83606 3.61951 8.40356 3.71601 7.97406 3.68451C7.90656 3.25201 7.97406 2.80951 8.15356 2.32501C8.30673 1.91472 8.5325 1.53534 8.82006 1.20501C9.12409 0.857551 9.49298 0.572732 9.90606 0.366512C10.3457 0.139845 10.7659 0.0175117 11.1666 -0.000488281C11.2186 0.452512 11.1666 0.898012 11.0001 1.37951C10.8458 1.80508 10.6204 2.20137 10.3336 2.55151C10.0409 2.89977 9.68127 3.18575 9.27606 3.39251L9.28906 3.39301Z"
      fill="currentColor"
    />
  </svg>
);

const GooglePlayIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" aria-hidden className={className}>
    <path d="M2.083 1.157a1.372 1.372 0 0 0-.695 1.207v15.272c0 .499.261.958.695 1.207l.07.063 8.557-8.557v-.202L2.153 1.094z" fill="url(#lp-12-gp-a)" />
    <path d="M13.563 13.017l-2.853-2.853v-.202l2.853-2.853.064.037 3.38 1.921a1.374 1.374 0 0 1 0 1.992l-3.38 1.921z" fill="url(#lp-12-gp-b)" />
    <path d="M13.627 12.98L10.71 10.06 2.083 18.643c.452.478 1.192.537 1.712.128z" fill="url(#lp-12-gp-c)" />
    <path d="M13.627 7.14L3.795 1.43C3.275 1.018 2.535 1.078 2.083 1.556l8.627 8.504z" fill="url(#lp-12-gp-d)" />
    <defs>
      <linearGradient id="lp-12-gp-a" x1="9.953" y1="2.335" x2="-2.44" y2="10.763" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00A0FF" />
        <stop offset="1" stopColor="#00AFFF" />
      </linearGradient>
      <linearGradient id="lp-12-gp-b" x1="18.1" y1="10.061" x2="1.631" y2="10.061" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FFD900" />
        <stop offset="1" stopColor="#FFBD00" />
      </linearGradient>
      <linearGradient id="lp-12-gp-c" x1="12.471" y1="12.371" x2="-2.607" y2="26.927" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FF3A44" />
        <stop offset="1" stopColor="#C31162" />
      </linearGradient>
      <linearGradient id="lp-12-gp-d" x1="0" y1="0" x2="12.005" y2="11.848" gradientUnits="userSpaceOnUse">
        <stop stopColor="#32A071" />
        <stop offset="0.068" stopColor="#2DA771" />
        <stop offset="0.476" stopColor="#15CF74" />
        <stop offset="0.801" stopColor="#06E775" />
        <stop offset="1" stopColor="#00F076" />
      </linearGradient>
    </defs>
  </svg>
);

const stores = {
  apple: { label: "Download on the", name: "App Store", icon: AppleIcon },
  google: { label: "Get it on", name: "Google Play", icon: GooglePlayIcon },
};

export const StoreButton = ({
  store,
  inverse = false,
  className,
}: {
  store: keyof typeof stores;
  // White button for the full color sections
  inverse?: boolean;
  className?: string;
}) => {
  const { label, name, icon: Icon } = stores[store];

  return (
    <a
      href="#"
      aria-label={`${label} ${name}`}
      className={cn(
        "group flex h-14 w-fit items-center gap-3 rounded-2xl px-5 transition-all duration-300 hover:-translate-y-0.5",
        inverse
          ? "bg-white text-gray-950 hover:bg-white/90"
          : "bg-foreground text-background hover:bg-foreground/90",
        className,
      )}
    >
      <Icon className="size-6 transition-transform duration-300 group-hover:scale-110" />
      <span className="flex flex-col items-start leading-tight">
        <span className="text-xs opacity-75">{label}</span>
        <span className="text-lg font-semibold tracking-tight whitespace-nowrap">{name}</span>
      </span>
    </a>
  );
};

// A made up code pattern with the three corner squares, for the scan hint.
// Swap it for a real QR image of your app link
const SIZE = 21;
const isFinder = (x: number, y: number) => {
  const inBox = (bx: number, by: number) =>
    x >= bx && x < bx + 7 && y >= by && y < by + 7;
  return inBox(0, 0) || inBox(SIZE - 7, 0) || inBox(0, SIZE - 7);
};
const finderOn = (x: number, y: number) => {
  const local = (v: number) => (v >= SIZE - 7 ? v - (SIZE - 7) : v);
  const lx = local(x);
  const ly = local(y);
  const ring = lx === 0 || ly === 0 || lx === 6 || ly === 6;
  const core = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4;
  return ring || core;
};
const cells = Array.from({ length: SIZE * SIZE }, (_, index) => {
  const x = index % SIZE;
  const y = Math.floor(index / SIZE);
  if (isFinder(x, y)) return finderOn(x, y);
  // Steady pseudo random fill, the same on server and client
  return ((x * 7 + y * 13 + x * y * 3) % 5) < 2;
});

export const ScanCode = ({ className }: { className?: string }) => (
  <div className={cn("flex items-center gap-4", className)}>
    <div className="relative rounded-2xl border border-border bg-background p-2.5">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="size-20 text-foreground" role="img" aria-label="Code to scan for the app download">
        {cells.map((on, index) =>
          on ? (
            <rect
              key={index}
              x={index % SIZE}
              y={Math.floor(index / SIZE)}
              width="1"
              height="1"
              rx="0.25"
              fill="currentColor"
            />
          ) : null,
        )}
      </svg>
      {/* A scan line that sweeps over the code */}
      <motion.span
        aria-hidden
        animate={{ y: [0, 78, 0] }}
        transition={{ duration: 2.6, ease: "easeInOut", repeat: Infinity }}
        className="absolute inset-x-2 top-2 h-0.5 rounded-full bg-blue-500 shadow-sm shadow-blue-500 motion-reduce:hidden"
      />
    </div>
    <p className="flex flex-col gap-1">
      <span className="text-sm font-medium">Scan to download</span>
      <span className="max-w-40 text-xs text-pretty text-muted-foreground">
        Point your phone camera here. Works on iOS and Android.
      </span>
    </p>
  </div>
);
