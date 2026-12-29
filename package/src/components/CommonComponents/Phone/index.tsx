"use client";

import { forwardRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChartPie,
  House,
  Plus,
  ReceiptText,
  Signal,
  Target,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type TabId = "home" | "insights" | "pay" | "goals" | "bills";

const tabs: { id: TabId; label: string; icon: LucideIcon }[] = [
  { id: "home", label: "Home", icon: House },
  { id: "insights", label: "Insights", icon: ChartPie },
  { id: "pay", label: "Pay", icon: Plus },
  { id: "goals", label: "Goals", icon: Target },
  { id: "bills", label: "Bills", icon: ReceiptText },
];

export type IslandNote = {
  id: string;
  icon: LucideIcon;
  tone: string;
  title: string;
  detail: string;
};

type PhoneProps = {
  children: ReactNode;
  tab: TabId;
  // A notification that opens out of the island at the top
  note?: IslandNote | null;
  className?: string;
};

/**
 * A phone built in code, so the app inside follows the light and dark theme.
 * The screen inside is passed as children and swaps with a short slide.
 */
const Phone = forwardRef<HTMLDivElement, PhoneProps>(function Phone(
  { children, tab, note, className },
  ref,
) {
  return (
    <div
      ref={ref}
      style={{ borderRadius: "3rem" }}
      className={cn(
        "relative aspect-9/19 w-80 shrink-0 bg-gray-950 p-2.5 ring-1 ring-foreground/10 dark:bg-muted dark:ring-foreground/20",
        className,
      )}
    >
      {/* Side buttons */}
      <span aria-hidden className="absolute top-28 -left-1 h-10 w-1 rounded-l-sm bg-gray-950 dark:bg-muted dark:ring-1 dark:ring-foreground/20" />
      <span aria-hidden className="absolute top-40 -left-1 h-16 w-1 rounded-l-sm bg-gray-950 dark:bg-muted dark:ring-1 dark:ring-foreground/20" />
      <span aria-hidden className="absolute top-32 -right-1 h-20 w-1 rounded-r-sm bg-gray-950 dark:bg-muted dark:ring-1 dark:ring-foreground/20" />

      <div
        style={{ borderRadius: "2.4rem" }}
        className="relative flex size-full flex-col overflow-hidden bg-background text-foreground"
      >
        {/* Status bar */}
        <div className="flex h-12 shrink-0 items-center justify-between px-7 pt-1 text-xs font-semibold">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <Signal aria-hidden className="size-3.5" />
            <Wifi aria-hidden className="size-3.5" />
            <span className="h-3 w-6 rounded-sm border border-foreground/50 p-px">
              <span className="block h-full w-3/4 rounded-xs bg-foreground" />
            </span>
          </span>
        </div>

        {/* The island, which opens into a notification */}
        <motion.div
          initial={false}
          animate={note ? { width: "90%", height: 56 } : { width: "34%", height: 28 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="absolute top-2.5 left-1/2 z-20 flex -translate-x-1/2 items-center overflow-hidden rounded-full bg-gray-950 text-white"
        >
          <AnimatePresence mode="wait">
            {note ? (
              <motion.div
                key={note.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.2 } }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                className="flex w-full items-center gap-3 px-3"
              >
                <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-full text-gray-950", note.tone)}>
                  <note.icon aria-hidden className="size-4" />
                </span>
                <span className="flex min-w-0 flex-col leading-tight">
                  <span className="truncate text-xs font-semibold">{note.title}</span>
                  <span className="truncate text-xs opacity-70">{note.detail}</span>
                </span>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.div>

        {/* Screen */}
        <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>

        {/* Tab bar, with the pay button raised in the middle */}
        <div className="relative flex shrink-0 items-end justify-between border-t border-border px-3 pt-2 pb-1">
          {tabs.map((item) => {
            const active = item.id === tab;

            if (item.id === "pay") {
              return (
                <span key={item.id} className="flex flex-1 justify-center">
                  <span
                    className={cn(
                      "-mt-6 flex size-12 items-center justify-center rounded-2xl text-white ring-4 ring-background transition-colors duration-300",
                      active ? "bg-blue-500" : "bg-gray-950 dark:bg-foreground dark:text-background",
                    )}
                  >
                    <item.icon aria-hidden className="size-5" />
                  </span>
                </span>
              );
            }

            return (
              <span
                key={item.id}
                className={cn(
                  "relative flex flex-1 flex-col items-center gap-1 py-1 text-xs transition-colors duration-300",
                  active ? "font-medium text-foreground" : "text-muted-foreground",
                )}
              >
                <item.icon aria-hidden className={cn("size-4", active && "text-blue-500")} />
                {item.label}
              </span>
            );
          })}
        </div>

        {/* Home indicator */}
        <span aria-hidden className="mx-auto mt-1 mb-2 h-1 w-28 shrink-0 rounded-full bg-foreground/30" />
      </div>
    </div>
  );
});

export default Phone;
