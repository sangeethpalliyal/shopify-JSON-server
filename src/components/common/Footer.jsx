import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ShieldCheck, Truck, RotateCcw } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full border-t border-dashed border-white/20 bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 divide-y divide-dashed divide-white/20 overflow-hidden rounded-2xl border border-dashed border-white/20 bg-[#0A0A0A] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="group/perk flex items-center gap-4 px-6 py-5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.03]">
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-black text-white transition-[border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/perk:border-[#D71921] group-hover/perk:shadow-[0_6px_20px_rgba(215,25,33,0.35)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 scale-0 rounded-full bg-[#D71921] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/perk:scale-100"
              />
              <Truck
                size={16}
                strokeWidth={1.75}
                className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/perk:translate-x-0.5"
              />
            </span>
            <div className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/perk:translate-x-0.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white">
                Fast delivery
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-neutral-400">
                Tracked hardware dispatch
              </p>
            </div>
          </div>

          <div className="group/perk flex items-center gap-4 px-6 py-5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.03]">
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-black text-white transition-[border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/perk:border-[#D71921] group-hover/perk:shadow-[0_6px_20px_rgba(215,25,33,0.35)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 scale-0 rounded-full bg-[#D71921] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/perk:scale-100"
              />
              <ShieldCheck
                size={16}
                strokeWidth={1.75}
                className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/perk:scale-110"
              />
            </span>
            <div className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/perk:translate-x-0.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white">
                Secure checkout
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-neutral-400">
                Protected account &amp; orders
              </p>
            </div>
          </div>

          <div className="group/perk flex items-center gap-4 px-6 py-5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.03]">
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-black text-white transition-[border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/perk:border-[#D71921] group-hover/perk:shadow-[0_6px_20px_rgba(215,25,33,0.35)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 scale-0 rounded-full bg-[#D71921] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/perk:scale-100"
              />
              <RotateCcw
                size={16}
                strokeWidth={1.75}
                className="relative z-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/perk:-rotate-180"
              />
            </span>
            <div className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/perk:translate-x-0.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white">
                Easy returns
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-neutral-400">
                Hassle-free device support
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 divide-y divide-dashed divide-white/20 overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A] md:grid-cols-12 md:divide-x md:divide-y-0">
          <div className="group/brand flex flex-col justify-between p-8 md:col-span-5">
            <div>
              <Link to="/" className="group inline-flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid grid-cols-3 gap-[3px] rounded-full border border-white/20 bg-black p-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-90 group-hover:border-[#D71921]/70"
                >
                  <span className="h-1 w-1 rounded-full bg-white" />
                  <span className="h-1 w-1 rounded-full bg-white/30" />
                  <span className="h-1 w-1 rounded-full bg-[#D71921] transition-transform duration-300 group-hover:scale-125" />
                  <span className="h-1 w-1 rounded-full bg-white/30" />
                  <span className="h-1 w-1 rounded-full bg-white" />
                  <span className="h-1 w-1 rounded-full bg-white/30" />
                  <span className="h-1 w-1 rounded-full bg-white" />
                  <span className="h-1 w-1 rounded-full bg-white/30" />
                  <span className="h-1 w-1 rounded-full bg-white" />
                </span>

                <span className="flex items-center gap-2 font-mono">
                  <span className="text-lg font-medium tracking-[0.14em] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:tracking-[0.2em]">
                    nStore
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/20 px-2 py-0.5 text-[9px] uppercase tracking-[0.22em] text-neutral-400 transition-colors duration-300 group-hover:border-white/40 group-hover:text-neutral-200">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
                    OS
                  </span>
                </span>
              </Link>

              <p className="mt-5 max-w-xs font-mono text-xs leading-relaxed text-neutral-400">
                Glyph-ready phones, audio gear, and modular accessories built
                for everyday clarity.
              </p>
            </div>

            <p className="mt-8 select-none font-mono text-4xl font-light leading-none tracking-[0.12em] text-white/[0.06] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/brand:tracking-[0.16em] group-hover/brand:text-white/[0.12] sm:text-5xl">
              nStore // OS
            </p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-dashed divide-white/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:col-span-7">
            <div className="p-8">
              <h3 className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
                Shop
              </h3>
              <ul className="mt-5 space-y-3 font-mono text-[11px] uppercase tracking-[0.18em]">
                <li>
                  <Link
                    to="/"
                    className="group/link inline-flex items-center gap-2 text-neutral-400 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-1 hover:text-white"
                  >
                    <span className="h-1 w-1 scale-0 rounded-full bg-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:scale-100" />
                    <span>Home</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products"
                    className="group/link inline-flex items-center gap-2 text-neutral-400 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-1 hover:text-white"
                  >
                    <span className="h-1 w-1 scale-0 rounded-full bg-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:scale-100" />
                    <span>All Products</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/cart"
                    className="group/link inline-flex items-center gap-2 text-neutral-400 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-1 hover:text-white"
                  >
                    <span className="h-1 w-1 scale-0 rounded-full bg-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:scale-100" />
                    <span>Cart</span>
                  </Link>
                </li>
              </ul>
            </div>

            <div className="p-8">
              <h3 className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
                Account
              </h3>
              <ul className="mt-5 space-y-3 font-mono text-[11px] uppercase tracking-[0.18em]">
                <li>
                  <Link
                    to="/orders"
                    className="group/link inline-flex items-center gap-2 text-neutral-400 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-1 hover:text-white"
                  >
                    <span className="h-1 w-1 scale-0 rounded-full bg-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:scale-100" />
                    <span>Orders</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/wishlist"
                    className="group/link inline-flex items-center gap-2 text-neutral-400 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-1 hover:text-white"
                  >
                    <span className="h-1 w-1 scale-0 rounded-full bg-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:scale-100" />
                    <span>Wishlist</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/profile"
                    className="group/link inline-flex items-center gap-2 text-neutral-400 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-1 hover:text-white"
                  >
                    <span className="h-1 w-1 scale-0 rounded-full bg-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:scale-100" />
                    <span>Profile</span>
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col justify-between p-8">
              <div>
                <h3 className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
                  Get Started
                </h3>
                <ul className="mt-5 space-y-3 font-mono text-[11px] uppercase tracking-[0.18em]">
                  <li>
                    <Link
                      to="/login"
                      className="group/link inline-flex items-center gap-2 text-neutral-400 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-1 hover:text-white"
                    >
                      <span className="h-1 w-1 scale-0 rounded-full bg-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:scale-100" />
                      <span>Login</span>
                    </Link>
                  </li>
                </ul>
              </div>

              <Link
                to="/register"
                className="group/cta relative mt-6 inline-flex h-10 items-center justify-between overflow-hidden rounded-full bg-white px-4 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-black transition-[color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white hover:shadow-[0_8px_24px_rgba(215,25,33,0.4)] active:scale-95"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:scale-100"
                />
                <span className="relative z-10">Create account</span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={2}
                  className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-dashed border-white/20 pt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} nStore. All rights reserved.</span>
          <span className="inline-flex items-center gap-2 text-neutral-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
            Pure tech. Zero noise.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
