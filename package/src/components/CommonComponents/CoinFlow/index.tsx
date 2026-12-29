"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

// Coins use only the dots palette, with gray-950 laid thinly on top for the
// shaded edge and the stamped sign.
// Canvas cannot read Tailwind classes, so the values are spelled out here
const AMBER_300 = "oklch(87.9% 0.169 91.605)";
const ORANGE_400 = "oklch(75% 0.183 55.934)";
const SKY_400 = "oklch(74.6% 0.16 232.661)";
const BLUE_500 = "oklch(62.3% 0.214 259.815)";
const TEAL_400 = "oklch(77.7% 0.152 181.912)";

const GOLD = {
  shade: "oklch(13% 0.028 261.692 / 0.28)",
  stamp: "oklch(13% 0.028 261.692 / 0.4)",
  shine: "oklch(100% 0 0)",
};

// Each coin is one of these: a light face with a deeper rim, all from the palette
const METALS = [
  { face: AMBER_300, rim: ORANGE_400 },
  { face: SKY_400, rim: BLUE_500 },
  { face: TEAL_400, rim: SKY_400 },
  { face: ORANGE_400, rim: AMBER_300 },
  { face: AMBER_300, rim: TEAL_400 },
];

// Cursor travel between two coins, in pixels
const SPACING = 26;
const MAX_COINS = 90;

type Coin = {
  // Start and bend of the curve it flies along, the end is read from its target
  sx: number;
  sy: number;
  bx: number;
  by: number;
  // The element it flies into, measured every frame because the page scrolls
  target: Element;
  born: number;
  duration: number;
  r: number;
  // Spin around its vertical axis, so the coin flips and shows its edge
  spin: number;
  spinSpeed: number;
  // Which color pair from METALS it wears
  metal: number;
};

// Mark any element with this attribute and coins will fly into it while it is on screen
export const COIN_TARGET = "data-coin-target";

const centerOf = (el: Element) => {
  const rect = el.getBoundingClientRect();
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
    radius: Math.min(rect.width, rect.height) / 2,
    rect,
  };
};

// The target on screen closest to the cursor, skipping hidden ones
const nearestTarget = (x: number, y: number) => {
  let best: Element | null = null;
  let bestDistance = Infinity;

  document.querySelectorAll(`[${COIN_TARGET}]`).forEach((el) => {
    const { x: cx, y: cy, rect } = centerOf(el);
    const onScreen =
      rect.width > 0 && rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
    if (!onScreen) return;
    const distance = Math.hypot(cx - x, cy - y);
    if (distance < bestDistance) {
      best = el;
      bestDistance = distance;
    }
  });

  return best as Element | null;
};

/**
 * Moving the cursor anywhere on the page sheds small spinning coins that curve
 * through the air and get pulled into the nearest coin target on screen (the
 * phone, the round up jar, the savings card), faster as they get close, like a magnet.
 */
export function CoinFlow() {
  const reduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (reduced || !canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let frame = 0;
    let running = false;
    let travelled = 0;
    let last: { x: number; y: number } | null = null;
    const coins: Coin[] = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    // Point on a curve from start, bent through the middle point, to the end
    const curve = (t: number, a: number, b: number, c: number) =>
      (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;

    // A coin turning around its vertical axis. Its width follows the
    // cosine of the spin, and a few edge layers give it thickness
    const drawCoin = (x: number, y: number, r: number, spin: number, metal: number) => {
      const { face, rim } = METALS[metal];
      const squeeze = Math.cos(spin);
      const rx = Math.max(Math.abs(squeeze) * r, 0.5);
      const thickness = r * 0.24 * Math.sin(spin);

      // Edge: rim color with a thin dark layer on top
      for (let k = 3; k >= 1; k--) {
        for (const fill of [rim, GOLD.shade]) {
          ctx.fillStyle = fill;
          ctx.beginPath();
          ctx.ellipse(x + (thickness * k) / 3, y, rx, r, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Face, a touch darker on the back side
      ctx.fillStyle = squeeze >= 0 ? face : rim;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, r, 0, 0, Math.PI * 2);
      ctx.fill();

      // Raised rim
      ctx.strokeStyle = squeeze >= 0 ? rim : GOLD.shade;
      ctx.lineWidth = Math.max(r * 0.14, 1);
      ctx.beginPath();
      ctx.ellipse(x, y, rx * 0.76, r * 0.76, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Stamped sign, hidden when the coin is nearly edge on
      if (Math.abs(squeeze) > 0.3) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(squeeze, 1);
        ctx.fillStyle = GOLD.stamp;
        ctx.font = `700 ${Math.round(r * 1.15)}px ui-sans-serif, system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("$", 0, r * 0.06);
        ctx.restore();
      }

      // Glint on the upper left
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = GOLD.shine;
      ctx.beginPath();
      ctx.ellipse(x - rx * 0.45, y - r * 0.45, rx * 0.16, r * 0.16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = coins.length - 1; i >= 0; i--) {
        const coin = coins[i];
        const linear = Math.min((now - coin.born) / coin.duration, 1);
        // Slow start, then pulled in harder, like a magnet
        const t = linear * linear * linear;

        if (linear >= 1) {
          coins.splice(i, 1);
          continue;
        }

        const end = centerOf(coin.target);
        coin.spin += coin.spinSpeed;
        drawCoin(
          curve(t, coin.sx, coin.bx, end.x),
          curve(t, coin.sy, coin.by, end.y),
          // Gets smaller as it falls into its target
          coin.r * (1 - linear * 0.45),
          coin.spin,
          coin.metal,
        );
      }

      if (coins.length) {
        frame = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };

    const spawn = (x: number, y: number, now: number) => {
      const target = nearestTarget(x, y);
      if (!target) return;
      const end = centerOf(target);
      const dx = end.x - x;
      const dy = end.y - y;
      const distance = Math.hypot(dx, dy);
      // Too close to the target, it would land at once
      if (distance < end.radius * 1.1) return;
      // Bend the path to one side, so coins swirl in instead of flying straight
      const side = Math.random() < 0.5 ? 1 : -1;
      const bend = distance * (0.25 + Math.random() * 0.35) * side;
      coins.push({
        sx: x,
        sy: y,
        bx: x + dx * 0.5 + (-dy / distance) * bend,
        by: y + dy * 0.5 + (dx / distance) * bend,
        target,
        born: now,
        duration: 900 + distance * 0.9 + Math.random() * 300,
        r: 8 + Math.random() * 4,
        spin: Math.random() * Math.PI * 2,
        spinSpeed: (0.12 + Math.random() * 0.1) * side,
        metal: Math.floor(Math.random() * METALS.length),
      });
      if (coins.length > MAX_COINS) coins.shift();
      start();
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const x = event.clientX;
      const y = event.clientY;
      if (last) travelled += Math.hypot(x - last.x, y - last.y);
      last = { x, y };
      if (travelled < SPACING) return;
      travelled = 0;
      spawn(x, y, performance.now());
    };

    const handleLeave = () => {
      last = null;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handleMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handleLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
    };
  }, [reduced]);

  if (reduced) return null;

  // Above the sections so coins show over every background, below the navbar
  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-40" />;
}
