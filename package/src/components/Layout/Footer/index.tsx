"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUp, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FOOTER_LINKS } from "@/components/Layout/Footer/data";
import { Logo } from "@/components/Layout/Header/Logo";
import { StoreButton } from "@/components/CommonComponents/StoreButtons";

const SocialIcon = ({ name }: { name: "x" | "instagram" | "linkedin" }) => {
  if (name === "x")
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  if (name === "instagram")
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className="size-4">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-4">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
};

const socials = [
  { name: "x" as const, label: "Coinly on X" },
  { name: "instagram" as const, label: "Coinly on Instagram" },
  { name: "linkedin" as const, label: "Coinly on LinkedIn" },
];

const Footer = () => {
  const id = useId();
  const [joined, setJoined] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setJoined(true);
  };

  return (
    <footer className="overflow-hidden border-t border-border bg-background px-4 pt-20 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-14">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <Logo />
            <p className="max-w-xs text-sm text-pretty text-muted-foreground">
              Coinly keeps every account, goal and bill in one calm app, so money stops being the thing you worry about.
            </p>
            <div className="flex flex-wrap gap-3">
              <StoreButton store="apple" className="h-12 rounded-xl px-4" />
              <StoreButton store="google" className="h-12 rounded-xl px-4" />
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {FOOTER_LINKS.map((group) => (
              <div key={group.title} className="flex flex-col gap-4">
                <p className="text-sm font-medium">{group.title}</p>
                <ul className="flex flex-col gap-3">
                  {group.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="flex flex-col gap-4 lg:col-span-3">
            <p className="text-sm font-medium">Money tips, once a month</p>
            <p className="text-sm text-muted-foreground">One short email with a savings idea that actually works. No spam.</p>
            {joined ? (
              <p className="flex items-center gap-2 text-sm font-medium text-teal-400" role="status">
                <Check aria-hidden className="size-4" />
                You are on the list
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                <Label htmlFor={`${id}-email`}>Email address</Label>
                <div className="flex gap-2">
                  <Input id={`${id}-email`} type="email" required autoComplete="email" placeholder="you@example.com" className="h-10 rounded-full px-4" />
                  <Button type="submit" size="icon" aria-label="Subscribe" className="size-10 shrink-0 cursor-pointer rounded-full">
                    <ArrowRight aria-hidden />
                  </Button>
                </div>
              </form>
            )}
            <div className="mt-2 flex gap-2">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  aria-label={social.label}
                  className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <SocialIcon name={social.name} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>Coinly is a financial technology company, not a bank. Banking services provided by partner banks, Member FDIC.</p>
          <a href="#" className="group flex shrink-0 items-center gap-2 transition-colors hover:text-foreground">
            Back to top
            <span className="flex size-8 items-center justify-center rounded-full border border-border transition-transform group-hover:-translate-y-0.5">
              <ArrowUp aria-hidden className="size-4" />
            </span>
          </a>
        </div>
      </div>

      {/* The name, huge and quiet at the very bottom */}
      <p
        aria-hidden
        style={{ fontSize: "clamp(6rem, 26vw, 26rem)" }}
        className="mx-auto -mb-6 max-w-7xl text-center leading-none font-semibold tracking-tighter text-foreground/5 select-none sm:-mb-12"
      >
        Coinly
      </p>
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row">
        <p>&copy; 2026 Coinly. All rights reserved.</p>
        <div className="flex gap-4">
          {["Privacy", "Terms", "Licenses"].map((item) => (
            <a key={item} href="#" className="transition-colors hover:text-foreground">
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
