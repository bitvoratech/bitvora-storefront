"use client";

import { IconPointFilled } from '@tabler/icons-react'
import Image from 'next/image'
import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { AdireStrip } from "./AdireStrip";
import { fadeUp, staggerContainer, EASE } from "../lib/motion";
import { hexToRgba, getContrastText } from "../lib/color";
import { PLANS } from "../lib/plans";

const SWATCHES = [
  { name: "pepper", hex: "#A73A3F" },
  { name: "mint", hex: "#b7e4c7" },
  { name: "marigold", hex: "#E7A038" },
  { name: "palm", hex: "#3E6E52" },
  { name: "teal", hex: "#2E7B8C" },
];

const PRODUCTS = [
  { name: "Woven Raffia Tote", meta: "₦18,500 · 12 in stock" },
  { name: "Adire Wrap Skirt", meta: "₦24,000 · 6 in stock" },
];

const DURATION_LONG = 0.7;
const COLOR_TRANSITION = { duration: 0.45, ease: EASE };

export function Hero() {
  const [activeSwatch, setActiveSwatch] = useState(2); // starts on marigold
  const [published, setPublished] = useState(true);

  const accent = SWATCHES[activeSwatch].hex;
  const accentText = getContrastText(accent);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-900 to-indigo-950 text-paper">
      {/* Top glow — tracks the picked accent instead of being fixed marigold */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        animate={{
          background: `radial-gradient(ellipse at 78% 0%, ${hexToRgba(accent, 0.14)}, transparent 55%)`,
        }}
        transition={COLOR_TRANSITION}
      />

      <div className="relative mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-5 sm:px-8 py-14 sm:py-20 md:grid-cols-[1.05fr_0.95fr] md:py-28">
        {/* Copy — rendered visible from the server (initial={false}): this is
            the page's main content, so it shouldn't wait on JavaScript to
            fade in, especially on mobile data. */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial={false}
          animate="show"
        >
          <motion.span
            variants={fadeUp}
            animate={{
              borderColor: hexToRgba(accent, 0.3),
              backgroundColor: hexToRgba(accent, 0.1),
              color: accent,
            }}
            transition={COLOR_TRANSITION}
            className="mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12.5px] font-semibold tracking-wide"
          >
            <IconPointFilled size={12} /> A Bitvoratech product
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mb-6 max-w-[600px] font-display text-4xl font-bold leading-[1.05] md:text-[56px]"
          >
            Storefronts that look like your brand,{" "}
            <motion.span animate={{ color: accent }} transition={COLOR_TRANSITION}>
              not a template.
            </motion.span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mb-8 max-w-[460px] text-[17px] leading-relaxed text-paper/70"
          >
            Build a fast, beautiful online store made for how Nigerians
            actually sell — WhatsApp orders, Naira pricing, your own delivery fees,
            no code required.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mb-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-3.5"
          >
            <motion.div
              animate={{ backgroundColor: accent }}
              whileHover={{ boxShadow: `0 6px 18px ${hexToRgba(accent, 0.35)}` }}
              transition={COLOR_TRANSITION}
              // Base colour in plain CSS so the button is visible before JS
              // loads; motion animates it from here when the swatch changes.
              style={{ color: accentText, backgroundColor: accent }}
              className="rounded-lg"
            >
              <Link
                href="/pricing"
                className="block rounded-lg px-5 py-3.5 sm:py-3 text-center text-[15px] sm:text-[14.5px] font-semibold transition hover:-translate-y-px"
              >
                Start your store
              </Link>
            </motion.div>
            <Link
              href="#how-it-works"
              className="rounded-lg border border-paper/30 px-5 py-3.5 sm:py-3 text-center text-[15px] sm:text-[14.5px] font-semibold transition hover:-translate-y-px"
            >
              See how it works
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="grid grid-cols-3 gap-4 sm:gap-7 max-w-[480px] border-t border-paper/15 pt-6"
          >
            {/* Concrete promises rather than vanity counters — no zeros on launch day. */}
            {/* Every plan is paid (see pricing FAQ) — don't imply a free tier. */}
            <Stat value={`₦${PLANS[0].monthly.toLocaleString()}`} label="a month to start" />
            <Stat value="Minutes" label="to launch your store" />
            <Stat value="Verified" label="sellers, NIN/CAC checked" />
          </motion.div>
        </motion.div>

        {/* Real Veloura demo storefront preview — desktop only */}
        <div className="relative hidden h-[520px] md:block">
          <motion.div
            initial={{ opacity: 0, y: 28, rotate: 1.5 }}
            animate={{ opacity: 1, y: [0, -5, 0], rotate: 1.5 }}
            transition={{
              opacity: { duration: DURATION_LONG, ease: EASE, delay: 0.35 },
              y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
            }}
            className="absolute right-0 top-0 w-[390px] overflow-hidden rounded-2xl border border-white/20 bg-white shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-center justify-between border-b border-sand-300 bg-paper-dim px-4 py-2.5">
              <span className="font-display text-xs font-semibold text-ink">Veloura &amp; Co · Live demo</span>
              <span className="rounded-full bg-sky-50 px-2 py-1 text-[10px] font-semibold text-sky-700">Verified seller</span>
            </div>
            <Image
              src="/feature/veloura-store.webp"
              alt="Veloura & Co live storefront with skincare products and collections"
              width={640}
              height={900}
              priority
              className="h-[390px] w-full object-cover object-top"
            />
            <div className="flex items-center justify-between gap-3 p-3.5 text-ink">
              <div>
                <p className="text-xs font-semibold">A storefront with its own identity</p>
                <p className="mt-0.5 text-[10px] text-ink-soft">Products · Categories · Brand story</p>
              </div>
              <span className="rounded-lg bg-palm-600 px-3 py-2 text-[10px] font-semibold text-white">Explore</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, x: -10, rotate: -3 }}
            animate={{ opacity: 1, y: 0, x: 0, rotate: -3 }}
            transition={{ duration: DURATION_LONG, ease: EASE, delay: 0.75 }}
            className="absolute bottom-2 left-0 w-[235px] overflow-hidden rounded-xl border border-white/30 bg-paper shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]"
          >
            <Image
              src="/feature/veloura-product.webp"
              alt="Veloura & Co Evening Wind-Down Duo product detail page"
              width={600}
              height={600}
              className="h-[145px] w-full object-cover object-center"
            />
            <div className="p-3 text-ink">
              <p className="text-[11px] font-semibold">Evening Wind-Down Duo</p>
              <div className="mt-1 flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold">₦180,000</span>
                <span className="rounded-md bg-[#ad6047] px-2.5 py-1.5 text-[10px] font-semibold text-white">Buy now</span>
              </div>
              <p className="mt-2 text-[10px] text-ink-soft">Cart · WhatsApp ordering</p>
            </div>
          </motion.div>

          <div className="absolute bottom-2 right-0 flex max-w-[135px] flex-col gap-2 rounded-xl border border-white/15 bg-indigo-950/90 p-3 shadow-xl">
            <span className="text-[10px] font-semibold text-paper/75">Brand accent preview</span>
            <div className="flex gap-1.5">
              {SWATCHES.map((s, i) => (
                <button
                  key={s.name}
                  aria-label={`Use ${s.name} as brand accent`}
                  onClick={() => setActiveSwatch(i)}
                  className="h-5 w-5 rounded-full transition"
                  style={{
                    background: s.hex,
                    boxShadow: i === activeSwatch ? "0 0 0 2px white" : "none",
                  }}
                />
              ))}
            </div>
            <button
              onClick={() => setPublished((v) => !v)}
              className="rounded-md px-2 py-1.5 text-[10px] font-semibold text-white"
              style={{ backgroundColor: published ? accent : "#5B5346" }}
            >
              {published ? "Store is live" : "Store unpublished"}
            </button>
          </div>
        </div>
      </div>

      <AdireStrip dark />
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col">
      <b className="font-display text-[15px] md:text-[21px] text-paper">{value}</b>
      <span className="mt-0.5 text-[12.5px] text-paper/55">{label}</span>
    </div>
  );
}