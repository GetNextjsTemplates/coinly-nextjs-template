"use client";

import Navbar from "@/components/Layout/Header";
import Story from "@/components/Home/Story";
import Features from "@/components/Home/Features";
import Testimonials from "@/components/Home/Testimonials";
import Calculator from "@/components/Home/Calculator";
import Cta from "@/components/Home/Cta";
import Footer from "@/components/Layout/Footer";
import { CoinFlow } from "@/components/CommonComponents/CoinFlow";

export default function CoinlyMobileAppLandingPage() {
  return (
    <div id="top" className="relative w-full overflow-x-clip bg-background text-foreground">
      <Navbar />
      <main>
        <Story />
        <Features />
        <Testimonials />
        <Calculator />
        <Cta />
      </main>
      <Footer />
      <CoinFlow />
    </div>
  );
}
