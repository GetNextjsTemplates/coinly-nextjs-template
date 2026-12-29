"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { BadgeCheck, Bell, Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { TESTIMONIALS } from "@/components/Home/Testimonials/data";
import { Reveal, SectionHeading } from "@/components/CommonComponents/Section";

const AUTOPLAY_MS = 6000;
const DAYS_IN_MONTH = 30;

const Testimonials = () => {
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const story = TESTIMONIALS[active];
  const autoplay = inView && !paused && !reduced;

  useEffect(() => {
    if (!autoplay) return undefined;
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % TESTIMONIALS.length), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [active, autoplay]);

  const at = (day: number) => ((day - 1) / (DAYS_IN_MONTH - 1)) * 100;

  return (
    <section id="stories" className="bg-muted/50 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        <SectionHeading
          eyebrow="Stories"
          title="Made for every kind of month."
          body="Payday, rent day, the mid month wobble and the weekend away. Four people, four moments from an ordinary November."
        />

        <Reveal>
          <div
            ref={ref}
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            className="flex flex-col gap-8 rounded-4xl border border-border bg-background p-6 sm:p-10"
          >
            {/* The month, with a marker for each story */}
            <div className="flex flex-col gap-3">
              <span className="flex justify-between text-xs text-muted-foreground">
                <span>Nov 1</span>
                <span>Nov 30</span>
              </span>
              <div className="relative h-14">
                <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-muted" />
                <motion.span
                  initial={false}
                  animate={{ width: `${at(story.day)}%` }}
                  transition={{ type: "spring", stiffness: 90, damping: 20 }}
                  className="absolute top-1/2 left-0 h-1 -translate-y-1/2 rounded-full bg-blue-500"
                />
                {TESTIMONIALS.map((item, index) => {
                  const current = index === active;

                  return (
                    <button
                      key={item.day}
                      type="button"
                      onClick={() => setActive(index)}
                      aria-label={`Show the ${item.moment.toLowerCase()} story, Nov ${item.day}`}
                      aria-current={current ? "true" : undefined}
                      style={{ left: `${at(item.day)}%` }}
                      className="group absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      <span
                        className={cn(
                          "flex size-5 items-center justify-center rounded-full border-2 bg-background transition-all duration-300",
                          current ? "scale-125 border-blue-500" : "border-foreground/30 group-hover:border-foreground",
                        )}
                      >
                        <span className={cn("size-2 rounded-full transition-colors", current ? "bg-blue-500" : "bg-transparent")} />
                      </span>
                      <span
                        className={cn(
                          "absolute top-7 hidden text-xs whitespace-nowrap transition-colors sm:block",
                          current ? "font-medium text-foreground" : "text-muted-foreground group-hover:text-foreground",
                        )}
                      >
                        {item.moment}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                transition={{ type: "spring", stiffness: 140, damping: 20 }}
                aria-live={autoplay ? "off" : "polite"}
                className="grid gap-8 lg:grid-cols-5 lg:items-center"
              >
                <figure className="flex flex-col gap-6 lg:col-span-3">
                  <span className="flex items-center gap-2 text-sm">
                    <span className="flex gap-0.5">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star key={star} aria-hidden className="size-4 fill-amber-300 text-amber-300" />
                      ))}
                    </span>
                    <span className="sr-only">5 out of 5 stars</span>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <BadgeCheck aria-hidden className="size-4 text-blue-500" />
                      Verified user
                    </span>
                  </span>
                  <blockquote className="text-2xl leading-snug font-medium tracking-tight text-balance sm:text-3xl">
                    &ldquo;{story.quote}&rdquo;
                  </blockquote>
                  <figcaption className="flex items-center gap-3">
                    <Avatar className="size-12">
                      <AvatarImage src={story.person.photo} alt={story.person.name} />
                      <AvatarFallback>{story.person.first[0]}</AvatarFallback>
                    </Avatar>
                    <span className="flex flex-col leading-tight">
                      <span className="font-medium">{story.person.name}</span>
                      <span className="text-sm text-muted-foreground">{story.role}</span>
                    </span>
                  </figcaption>
                </figure>

                {/* What the app showed them that day */}
                <div className="flex flex-col gap-3 lg:col-span-2">
                  <span className="text-sm text-muted-foreground">
                    Nov {story.day} · {story.moment}
                  </span>
                  <div className="flex items-center gap-3 rounded-3xl bg-gray-950 p-4 text-white dark:bg-muted dark:text-foreground">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-blue-500 text-white">
                      <Bell aria-hidden className="size-4" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col leading-tight">
                      <span className="flex items-center justify-between text-xs opacity-70">
                        <span>Coinly</span>
                        <span>now</span>
                      </span>
                      <span className="truncate text-sm font-semibold">{story.note.title}</span>
                      <span className="truncate text-sm opacity-80">{story.note.detail}</span>
                    </span>
                  </div>
                  <div className="h-1 overflow-hidden rounded-full bg-muted">
                    {autoplay ? (
                      <motion.span
                        key={active}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                        className="block h-full bg-foreground/30"
                      />
                    ) : null}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Testimonials;
