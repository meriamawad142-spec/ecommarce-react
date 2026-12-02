"use client";

import { useState } from "react";
import {
  FiMail,
  FiArrowRight,
  FiSmartphone,
  FiStar,
} from "react-icons/fi";
import { FaLeaf, FaTruck, FaTag, FaApple, FaGooglePlay } from "react-icons/fa";

const perks = [
  { icon: <FaLeaf />, label: "Fresh Picks Weekly" },
  { icon: <FaTruck />, label: "Free Delivery Codes" },
  { icon: <FaTag />, label: "Members-Only Deals" },
];

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: call subscribe API with email
    setEmail("");
  };

  return (
    <section className="w-full px-4 py-16">
      <div className="relative mx-auto w-full max-w-[1040px] overflow-hidden rounded-[32px] border border-gray-100 bg-gradient-to-br from-green-50/60 via-gray-50 to-rose-50/60 p-5 shadow-lg shadow-green-100/50 md:p-10">
        {/* Decorative glow */}
        <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-green-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-green-200/40 blur-3xl" />

        <div className="relative grid gap-8 lg:grid-cols-[1fr_auto_340px] lg:gap-10">
          {/* ===== Left: Newsletter ===== */}
          <div>
            {/* Badge */}
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 text-xl text-white shadow-md shadow-green-300/50">
                <FiMail />
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-bold uppercase tracking-wide text-green-600">
                  Newsletter
                </p>
                <p className="text-[11px] text-gray-500">50,000+ subscribers</p>
              </div>
            </div>

            {/* Heading */}
            <h2 className="mt-6 text-2xl font-bold text-gray-900 md:text-[28px]">
              Get the Freshest Updates{" "}
              <span className="text-green-600">Delivered Free</span>
            </h2>
            <p className="mt-3 text-sm text-gray-500 md:text-base">
              Weekly recipes, seasonal offers &amp; exclusive member perks.
            </p>

            {/* Perks */}
            <ul className="mt-5 flex flex-wrap gap-3">
              {perks.map((p) => (
                <li
                  key={p.label}
                  className="flex items-center gap-2 rounded-full border border-gray-100 bg-white px-3 py-2 text-xs text-gray-700 shadow-sm"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-[11px] text-green-600">
                    {p.icon}
                  </span>
                  {p.label}
                </li>
              ))}
            </ul>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="mt-6 flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-12 flex-1 rounded-xl border-2 border-gray-100 bg-white px-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-green-500"
              />
              <button
                type="submit"
                className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 px-6 text-sm font-semibold text-white shadow-md shadow-green-300/50 transition hover:brightness-110"
              >
                Subscribe <FiArrowRight />
              </button>
            </form>
            <p className="mt-3 text-[11px] text-gray-400">
              ✨ Unsubscribe anytime. No spam, ever.
            </p>
          </div>

          {/* Divider */}
          <div className="hidden w-px bg-gray-200/70 lg:block" />

          {/* ===== Right: App card ===== */}
          <div className="relative overflow-hidden rounded-3xl bg-[#161e2e] p-6 text-white">
            <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-green-500/20 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-green-500/20 blur-2xl" />

            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-[10px] font-semibold uppercase text-green-400">
                <FiSmartphone /> Mobile App
              </span>

              <h3 className="mt-5 text-lg font-bold">Shop Faster on Our App</h3>
              <p className="mt-3 text-xs text-gray-400">
                Get app-exclusive deals &amp; 15% off your first order.
              </p>

              <div className="mt-5 flex flex-col gap-3">
                <a
                  href="#"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 px-4 py-3 transition hover:bg-white/15"
                >
                  <FaApple className="text-2xl" />
                  <div className="leading-tight">
                    <p className="text-[9px] uppercase text-gray-400">Download on</p>
                    <p className="text-sm font-semibold">App Store</p>
                  </div>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 px-4 py-3 transition hover:bg-white/15"
                >
                  <FaGooglePlay className="text-xl" />
                  <div className="leading-tight">
                    <p className="text-[9px] uppercase text-gray-400">Get it on</p>
                    <p className="text-sm font-semibold">Google Play</p>
                  </div>
                </a>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs text-gray-400">
                <span className="flex gap-0.5 text-yellow-400">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <FiStar key={s} className="fill-current" />
                  ))}
                </span>
                4.9 · 100K+ downloads
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}