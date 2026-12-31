import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full border-t border-dashed border-white/20 bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 divide-y divide-dashed divide-white/20 rounded-2xl border border-dashed border-white/20 bg-[#0A0A0A] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex items-center gap-4 px-6 py-5 transition-colors hover:bg-white/[0.02]">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black text-white">
              <Truck size={16} strokeWidth={1.75} />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white">
                Fast delivery
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-neutral-400">
                Tracked hardware dispatch
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 px-6 py-5 transition-colors hover:bg-white/[0.02]">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black text-white">
              <ShieldCheck size={16} strokeWidth={1.75} />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white">
                Secure checkout
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-neutral-400">
                Protected account &amp; orders
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 px-6 py-5 transition-colors hover:bg-white/[0.02]">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black text-white">
              <RotateCcw size={16} strokeWidth={1.75} />
            </span>
            <div>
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
          <div className="flex flex-col justify-between p-8 md:col-span-5">
            <div>
              <Link to="/" className="group inline-flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid grid-cols-3 gap-[3px] rounded-full border border-white/20 bg-black p-2 transition-colors duration-200 group-hover:border-white/50"
                >
                  <span className="h-1 w-1 rounded-full bg-white" />
                  <span className="h-1 w-1 rounded-full bg-white/30" />
                  <span className="h-1 w-1 rounded-full bg-[#D71921]" />
                  <span className="h-1 w-1 rounded-full bg-white/30" />
                  <span className="h-1 w-1 rounded-full bg-white" />
                  <span className="h-1 w-1 rounded-full bg-white/30" />
                  <span className="h-1 w-1 rounded-full bg-white" />
                  <span className="h-1 w-1 rounded-full bg-white/30" />
                  <span className="h-1 w-1 rounded-full bg-white" />
                </span>

                <span className="flex items-center gap-2 font-mono">
                  <span className="text-lg font-medium tracking-[0.14em] text-white">
                    nStore
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/20 px-2 py-0.5 text-[9px] uppercase tracking-[0.22em] text-neutral-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
                    OS
                  </span>
                </span>
              </Link>

              <p className="mt-5 max-w-xs font-mono text-xs leading-relaxed text-neutral-400">
                Glyph-ready phones, audio gear, and modular accessories built
                for everyday clarity.
              </p>
            </div>

            <p className="mt-8 select-none font-mono text-4xl font-light leading-none tracking-[0.12em] text-white/[0.06] sm:text-5xl">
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
                    className="text-neutral-400 transition-colors hover:text-white"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products"
                    className="text-neutral-400 transition-colors hover:text-white"
                  >
                    All Products
                  </Link>
                </li>
                <li>
                  <Link
                    to="/cart"
                    className="text-neutral-400 transition-colors hover:text-white"
                  >
                    Cart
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
                    className="text-neutral-400 transition-colors hover:text-white"
                  >
                    Orders
                  </Link>
                </li>
                <li>
                  <Link
                    to="/whishlist"
                    className="text-neutral-400 transition-colors hover:text-white"
                  >
                    Wishlist
                  </Link>
                </li>
                <li>
                  <Link
                    to="/profile"
                    className="text-neutral-400 transition-colors hover:text-white"
                  >
                    Profile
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
                      className="text-neutral-400 transition-colors hover:text-white"
                    >
                      Login
                    </Link>
                  </li>
                </ul>
              </div>

              <Link
                to="/register"
                className="mt-6 inline-flex h-10 items-center justify-between rounded-full bg-white px-4 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-black transition-colors hover:bg-[#D71921] hover:text-white"
              >
                <span>Create account</span>
                <ArrowUpRight size={14} strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-dashed border-white/20 pt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} nStore. All rights reserved.</span>
          <span className="inline-flex items-center gap-2 text-neutral-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
            Pure tech. Zero noise.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
