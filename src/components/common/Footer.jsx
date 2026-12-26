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
    <footer className="relative mt-16 w-full overflow-hidden border-t border-white/10 bg-slate-950 text-slate-300">
      <div className="pointer-events-none absolute -top-28 -right-24 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 left-10 h-64 w-64 rounded-full bg-indigo-500/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 border-b border-white/10 pb-10 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
              <Truck size={18} />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">Fast delivery</p>
              <p className="text-xs text-slate-400">Tracked orders to your door</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
              <ShieldCheck size={18} />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">Secure checkout</p>
              <p className="text-xs text-slate-400">Protected account &amp; orders</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
              <RotateCcw size={18} />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">Easy returns</p>
              <p className="text-xs text-slate-400">Hassle-free order support</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 py-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/30">
                <ShoppingBag size={18} />
              </span>
              <span>
                ShopMart<span className="text-blue-400">.</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Good finds and everyday essentials brought together in one clean,
              simple storefront.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-xs font-semibold tracking-widest text-white uppercase">
                Shop
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/"
                    className="text-slate-400 transition hover:text-white"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/products"
                    className="text-slate-400 transition hover:text-white"
                  >
                    All Products
                  </Link>
                </li>
                <li>
                  <Link
                    to="/cart"
                    className="text-slate-400 transition hover:text-white"
                  >
                    Cart
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-widest text-white uppercase">
                Account
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/orders"
                    className="text-slate-400 transition hover:text-white"
                  >
                    Orders
                  </Link>
                </li>
                <li>
                  <Link
                    to="/whishlist"
                    className="text-slate-400 transition hover:text-white"
                  >
                    Wishlist
                  </Link>
                </li>
                <li>
                  <Link
                    to="/profile"
                    className="text-slate-400 transition hover:text-white"
                  >
                    Profile
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-widest text-white uppercase">
                Get Started
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/login"
                    className="text-slate-400 transition hover:text-white"
                  >
                    Login
                  </Link>
                </li>
                <li>
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-1 font-medium text-blue-400 transition hover:text-blue-300"
                  >
                    Create account
                    <ArrowUpRight size={14} />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} ShopMart. All rights reserved.</span>
          <span className="text-slate-500">The Everyday Store</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
