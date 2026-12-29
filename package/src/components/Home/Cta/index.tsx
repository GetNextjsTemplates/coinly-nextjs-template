"use client";

import { motion, useReducedMotion } from "motion/react";
import { Gift } from "lucide-react";
import Phone from "@/components/CommonComponents/Phone";
import { Screen } from "@/components/CommonComponents/Phone/screens";
import { StoreButton } from "@/components/CommonComponents/StoreButtons";
import { DEEP_BLUE } from "@/components/Home/Story";
import { Reveal } from "@/components/CommonComponents/Section";

const Cta = () => {
  const reduced = useReducedMotion() ?? false;

  return (
    <section id="download" className="px-4 pb-24 sm:px-6 lg:px-8">
      <Reveal>
        <div
          style={{ background: DEEP_BLUE }}
          className="relative mx-auto flex max-w-7xl flex-col items-center gap-8 overflow-hidden rounded-4xl px-6 pt-16 text-center text-white sm:pt-20"
        >
          <div
            aria-hidden
            style={{
              backgroundImage:
                "linear-gradient(oklch(100% 0 0 / 0.06) 1px, transparent 1px), linear-gradient(90deg, oklch(100% 0 0 / 0.06) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage: "radial-gradient(ellipse 60% 70% at 50% 30%, black, transparent)",
              WebkitMaskImage: "radial-gradient(ellipse 60% 70% at 50% 30%, black, transparent)",
            }}
            className="absolute inset-0"
          />

          <span className="relative flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm">
            <Gift aria-hidden className="size-4 text-amber-300" />
            Your first month of Coinly Plus is on us
          </span>
          <h2 className="relative max-w-3xl text-4xl leading-none font-semibold tracking-tight text-balance sm:text-6xl">
            Your calmest money month starts today.
          </h2>
          <p className="relative max-w-xl text-lg text-pretty text-white/85">
            Download Coinly, link your accounts in two minutes and let the app do the remembering.
          </p>
          <div className="relative flex flex-wrap justify-center gap-3">
            <StoreButton store="apple" inverse />
            <StoreButton store="google" inverse />
          </div>

          {/* The phone peeks up from the bottom edge */}
          <motion.div
            initial={reduced ? false : { y: 120 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ type: "spring", stiffness: 70, damping: 16 }}
            data-coin-target
            className="relative -mb-56 mt-4 sm:-mb-48"
          >
            <Phone tab="home" className="w-72 sm:w-80">
              <Screen screen="home" sub={0} />
            </Phone>
          </motion.div>
        </div>
      </Reveal>
    </section>
  );
};

export default Cta;
