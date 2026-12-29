"use client";

import { useCallback, useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/components/Layout/Header/data";
import { Logo } from "@/components/Layout/Header/Logo";

// The pinned story is hidden on phones, so Features falls back to the stacked one
const featuresTarget = () => {
  const pinned = document.getElementById("features");
  if (pinned && pinned.offsetParent !== null) return pinned;
  return document.getElementById("features-stacked");
};

const SECTIONS = [
  { title: "Stories", id: "stories" },
  { title: "Savings", id: "savings" },
  { title: "Download", id: "download" },
];

// The last section whose top has passed 40% of the screen is the active one
const currentSection = () => {
  const line = window.innerHeight * 0.4;
  let current = "Home";
  const features = featuresTarget();
  if (features && features.getBoundingClientRect().top <= line)
    current = "Features";
  for (const section of SECTIONS) {
    const el = document.getElementById(section.id);
    if (el && el.getBoundingClientRect().top <= line) current = section.title;
  }
  return current;
};

const handleFeatures = (event: React.MouseEvent<HTMLAnchorElement>) => {
  const target = featuresTarget();
  if (!target || target.id === "features") return;
  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth" });
};

// Light and dark switch. The icon only shows once mounted, since the theme is unknown on the server
const ThemeToggle = ({ inverse }: { inverse: boolean }) => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "size-10 cursor-pointer overflow-hidden rounded-full",
        inverse && "border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white",
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {mounted ? (
          <motion.span
            key={isDark ? "moon" : "sun"}
            initial={{ y: 16, rotate: -90, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            exit={{ y: -16, rotate: 90, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="flex"
          >
            {isDark ? <Moon aria-hidden className="size-4" /> : <Sun aria-hidden className="size-4" />}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </Button>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  // True while a full color section sits under the navbar
  const [inverse, setInverse] = useState(false);
  const [active, setActive] = useState("Home");

  const handleResize = useCallback(() => {
    if (window.innerWidth >= 1024) setIsOpen(false);
  }, []);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      // Look under the middle of the bar for a visible full color area
      const probe = 40;
      const onColor = Array.from(
        document.querySelectorAll("[data-nav-inverse]"),
      ).some((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top > probe || rect.bottom < probe) return false;
        return Number(getComputedStyle(el).opacity) > 0.5;
      });
      setInverse(onColor);
      setActive(currentSection());
    };
    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(frame);
    };
  }, [handleResize]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full border-b transition-colors duration-300",
        inverse
          ? "border-white/10 bg-transparent text-white"
          : scrolled
            ? "border-border bg-background/80 backdrop-blur-md"
            : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo inverse={inverse} />

        <nav
          aria-label="Main"
          onMouseLeave={() => setHovered(null)}
          className={cn(
            "hidden items-center rounded-full border p-1 backdrop-blur-md transition-colors duration-300 lg:flex",
            inverse
              ? "border-white/20 bg-white/10"
              : "border-border bg-background/70",
          )}
        >
          {NAV_LINKS.map((item) => {
            const isActive = item.title === active;
            // The pill sits under the hovered link, or the active one when nothing is hovered
            const isHighlighted = (hovered ?? active) === item.title;

            return (
              <a
                key={item.title}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={item.href === "#features" ? handleFeatures : undefined}
                onMouseEnter={() => setHovered(item.title)}
                onFocus={() => setHovered(item.title)}
                onBlur={() => setHovered(null)}
                className={cn(
                  "relative isolate rounded-full px-4 py-1.5 text-sm transition-colors outline-none",
                  isActive && "font-semibold",
                  inverse
                    ? isHighlighted
                      ? "text-white"
                      : "text-white/75 hover:text-white"
                    : isHighlighted
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                )}
              >
                {isHighlighted ? (
                  <motion.span
                    layoutId="nav-pill"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className={cn(
                      "absolute inset-0 -z-10 rounded-full",
                      inverse ? "bg-white/15" : "bg-muted",
                    )}
                  />
                ) : null}
                {item.title}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle inverse={inverse} />
          <a
            href="#download"
            className={cn(buttonVariants(), cn(
              "hidden h-10 cursor-pointer rounded-full px-4 lg:inline-flex",
              inverse && "bg-white text-gray-950 hover:bg-white/90",
            ))}
          >
            Get the app
          </a>

          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Open menu"
                    className={cn(
                      "size-10 cursor-pointer rounded-full",
                      inverse &&
                        "border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white",
                    )}
                  />
                }
              >
                <Menu className="size-5" />
              </SheetTrigger>
              <SheetContent
                side="right"
                showCloseButton={false}
                className="flex flex-col gap-6 overflow-auto border-l border-border bg-background p-5 text-foreground"
              >
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>

                <SheetHeader className="flex-row items-center justify-between p-0">
                  <Logo />
                  <SheetClose
                    aria-label="Close menu"
                    className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted"
                  >
                    <X className="size-4" />
                  </SheetClose>
                </SheetHeader>

                <nav aria-label="Mobile" className="flex flex-col gap-1">
                  {NAV_LINKS.map((item) => (
                    <SheetClose
                      key={item.title}
                      nativeButton={false}
                      render={
                        <a
                          href={item.href}
                          aria-current={
                            item.title === active ? "page" : undefined
                          }
                          onClick={
                            item.href === "#features"
                              ? handleFeatures
                              : undefined
                          }
                          className={cn(
                            "rounded-full px-4 py-2.5 text-base transition-colors hover:bg-muted hover:text-foreground",
                            item.title === active
                              ? "bg-muted font-semibold text-foreground"
                              : "text-muted-foreground",
                          )}
                        />
                      }
                    >
                      {item.title}
                    </SheetClose>
                  ))}
                </nav>

                <SheetClose
                  nativeButton={false}
                  render={
                    <a
                      href="#download"
                      className="mt-auto flex h-11 w-full items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80"
                    />
                  }
                >
                  Get the app
                </SheetClose>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
