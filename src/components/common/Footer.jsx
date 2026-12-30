import React from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  ArrowUpRight,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-16 w-full border-t border-white/15 bg-[#0A0A0A] text-white">
      <div className="grid grid-cols-1 divide-y divide-white/15 border-b border-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="flex items-center gap-4 px-6 py-5 transition-colors hover:bg-white/[0.03] sm:px-8">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#C8F135] text-[#0A0A0A]">
            <Truck size={18} strokeWidth={2.2} />
          </span>
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-white">
              Fast delivery
            </p>
            <p className="mt-0.5 text-xs text-neutral-400">
              Tracked orders to your door
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 px-6 py-5 transition-colors hover:bg-white/[0.03] sm:px-8">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#C8F135] text-[#0A0A0A]">
            <ShieldCheck size={18} strokeWidth={2.2} />
          </span>
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-white">
              Secure checkout
            </p>
            <p className="mt-0.5 text-xs text-neutral-400">
              Protected account &amp; orders
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 px-6 py-5 transition-colors hover:bg-white/[0.03] sm:px-8">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#C8F135] text-[#0A0A0A]">
            <RotateCcw size={18} strokeWidth={2.2} />
          </span>
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-white">
              Easy returns
            </p>
            <p className="mt-0.5 text-xs text-neutral-400">
              Hassle-free order support
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 divide-y divide-white/15 md:grid-cols-12 md:divide-x md:divide-y-0">
        <div className="flex flex-col justify-between px-6 py-10 sm:px-8 md:col-span-5">
          <div>
            <Link to="/" className="group inline-flex items-center gap-3.5">
              <span className="flex h-9 w-9 items-center justify-center bg-[#C8F135] text-[#0A0A0A] transition-transform duration-200 group-hover:-rotate-6">
                <ShoppingBag size={18} strokeWidth={2.4} />
              </span>
              <span className="flex items-baseline gap-1.5">
                <span className="text-xl font-black uppercase italic tracking-[-0.04em] text-white">
                  ShopMart
                </span>
                <span className="bg-[#C8F135] px-1 py-0.5 text-[9px] font-black uppercase not-italic tracking-[0.16em] text-[#0A0A0A]">
                  INTL
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-neutral-400">
              Good finds and everyday essentials brought together in one clean,
              simple storefront.
            </p>
          </div>

          <p className="mt-8 select-none text-4xl font-black uppercase italic leading-none tracking-[-0.05em] text-white/[0.06] sm:text-5xl">
            ShopMart INTL
          </p>
        </div>

        <div className="grid grid-cols-1 divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:col-span-7">
          <div className="px-6 py-10 sm:px-8">
            <h3 className="inline-block border-b-2 border-[#C8F135] pb-1 text-[11px] font-black uppercase tracking-[0.22em] text-white">
              Shop
            </h3>
            <ul className="mt-5 space-y-3 text-[11px] font-bold uppercase tracking-[0.16em]">
              <li>
                <Link
                  to="/"
                  className="text-neutral-400 transition-colors hover:text-[#C8F135]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-neutral-400 transition-colors hover:text-[#C8F135]"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="text-neutral-400 transition-colors hover:text-[#C8F135]"
                >
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          <div className="px-6 py-10 sm:px-8">
            <h3 className="inline-block border-b-2 border-[#C8F135] pb-1 text-[11px] font-black uppercase tracking-[0.22em] text-white">
              Account
            </h3>
            <ul className="mt-5 space-y-3 text-[11px] font-bold uppercase tracking-[0.16em]">
              <li>
                <Link
                  to="/orders"
                  className="text-neutral-400 transition-colors hover:text-[#C8F135]"
                >
                  Orders
                </Link>
              </li>
              <li>
                <Link
                  to="/whishlist"
                  className="text-neutral-400 transition-colors hover:text-[#C8F135]"
                >
                  Wishlist
                </Link>
              </li>
              <li>
                <Link
                  to="/profile"
                  className="text-neutral-400 transition-colors hover:text-[#C8F135]"
                >
                  Profile
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between px-6 py-10 sm:px-8">
            <div>
              <h3 className="inline-block border-b-2 border-[#C8F135] pb-1 text-[11px] font-black uppercase tracking-[0.22em] text-white">
                Get Started
              </h3>
              <ul className="mt-5 space-y-3 text-[11px] font-bold uppercase tracking-[0.16em]">
                <li>
                  <Link
                    to="/login"
                    className="text-neutral-400 transition-colors hover:text-[#C8F135]"
                  >
                    Login
                  </Link>
                </li>
              </ul>
            </div>

            <Link
              to="/register"
              className="mt-6 inline-flex items-center justify-between bg-[#C8F135] px-4 py-3 text-[11px] font-black uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-white"
            >
              <span>Create account</span>
              <ArrowUpRight size={15} strokeWidth={2.4} />
            </Link>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-start justify-between gap-2 border-t border-white/15 px-6 py-4 text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-400 sm:flex-row sm:items-center sm:px-8">
        <span>© {new Date().getFullYear()} ShopMart. All rights reserved.</span>
        <span className="text-[#C8F135]">The Everyday Store</span>
      </div>
    </footer>
  );
};

export default Footer;
