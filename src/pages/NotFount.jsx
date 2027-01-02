import React from "react";
import { Link } from "react-router-dom";
import { Home, ShoppingBag, Compass } from "lucide-react";
import usePageTitle from "../hooks/usePageTitle";

const NotFount = () => {
  usePageTitle("404 Not found")
  return (
    <section className="flex min-h-[calc(100vh-4rem)] w-full items-center justify-center bg-black px-4 py-12 text-white">
      <div className="group/card w-full max-w-md divide-y divide-dashed divide-white/20 overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30">
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-black text-white transition-[border-color,box-shadow,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-105 group-hover/card:border-[#D71921] group-hover/card:shadow-[0_8px_24px_rgba(215,25,33,0.35)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-100"
              />
              <Compass
                size={18}
                strokeWidth={1.75}
                className="relative z-10 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:rotate-90 group-hover/card:scale-110"
              />
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300 transition-colors duration-300 group-hover/card:border-white/35">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
              404 // Lost Route
            </span>
          </div>

          <p className="mt-7 select-none font-mono text-6xl font-light leading-none tracking-[0.06em] text-white/15 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:tracking-[0.12em] group-hover/card:text-white/30">
            404
          </p>

          <h1 className="mt-4 text-4xl font-light leading-none tracking-[-0.03em] text-white">
            Page not found.
          </h1>

          <p className="mt-3 font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-neutral-400">
            The page you are looking for may have moved, been removed, or never
            existed in the store.
          </p>
        </div>

        <div className="flex flex-col gap-3 p-6 sm:px-8">
          <Link
            to="/"
            className="group/home relative flex h-11 w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-white px-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-black transition-[color,box-shadow,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white hover:shadow-[0_10px_28px_rgba(215,25,33,0.45)] active:scale-95"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/home:scale-100"
            />
            <Home
              size={14}
              strokeWidth={2}
              className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/home:-translate-y-0.5"
            />
            <span className="relative z-10">Go home</span>
          </Link>

          <Link
            to="/products"
            className="group/browse relative flex h-11 w-full items-center justify-center gap-2.5 overflow-hidden rounded-full border border-white/20 bg-white/[0.03] px-6 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-200 transition-[color,border-color,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white hover:text-black active:scale-95"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-white transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/browse:scale-100"
            />
            <ShoppingBag
              size={14}
              strokeWidth={1.9}
              className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/browse:-translate-y-0.5"
            />
            <span className="relative z-10">Browse products</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFount;
