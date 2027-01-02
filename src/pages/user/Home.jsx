import React, { useEffect } from "react";
import { useProductStore } from "../../store/useProductStore";
import ProductCard from "../../components/product/ProductCard";
import { Link } from "react-router-dom";
import usePageTitle from "../../hooks/usePageTitle";

const Home = () => {
  usePageTitle("Home")
  const products = useProductStore((state) => state.products);
  const fetchProducts = useProductStore((state) => state.fetchProducts);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="min-h-screen w-full bg-black text-white">
      <section className="w-full border-b border-dashed border-white/20 bg-black">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Hero Left Card */}
            <div className="group/hero relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A] p-8 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/35 sm:p-12 lg:col-span-8">
              {/* Subtle Glyph-style 5-segment LED strip echoing the hardware aesthetic */}
              <div
                aria-hidden="true"
                className="pointer-events-none mb-6 flex items-center gap-1.5 sm:mb-0 sm:self-end"
              >
                <span className="h-2.5 w-6 rounded-[2px] bg-[#D71921] shadow-[0_0_12px_rgba(215,25,33,0.75)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/hero:w-8" />
                <span className="h-2.5 w-6 rounded-[2px] bg-white/85 shadow-[0_0_10px_rgba(255,255,255,0.45)] transition-all delay-75 duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/hero:bg-white" />
                <span className="h-2.5 w-6 rounded-[2px] bg-white/70 transition-all delay-100 duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/hero:bg-white" />
                <span className="h-2.5 w-6 rounded-[2px] bg-white/50 transition-all delay-150 duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/hero:bg-white/90" />
                <span className="h-2.5 w-6 rounded-[2px] bg-white/30 transition-all delay-200 duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/hero:bg-white/80" />
              </div>

              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300 transition-colors duration-300 group-hover/hero:border-white/35">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
                  nStore // Hardware Drop
                </span>

                <h1 className="mt-8 text-5xl font-light leading-[0.98] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
                  Pure tech.{" "}
                  <span className="font-mono text-neutral-500 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/hero:text-neutral-300">
                    Zero noise.
                  </span>
                </h1>

                <p className="mt-6 max-w-lg font-mono text-xs leading-relaxed tracking-[0.04em] text-neutral-400 sm:text-sm">
                  Transparent design, Glyph-ready phones, and precision audio
                  gear engineered for everyday clarity.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Link
                  to="/products"
                  className="group/cta relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-white px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-black transition-[color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white hover:shadow-[0_10px_28px_rgba(215,25,33,0.45)] active:scale-95"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:scale-100"
                  />
                  <span className="relative z-10">Explore devices</span>
                  <span
                    aria-hidden="true"
                    className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-1"
                  >
                    →
                  </span>
                </Link>
                <span className="rounded-full border border-dashed border-white/20 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 transition-colors duration-300 group-hover/hero:border-white/35 group-hover/hero:text-neutral-300">
                  Series (03) // Ready
                </span>
              </div>
            </div>

            {/* Hero Right Card */}
            <div className="group/media flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/40 lg:col-span-4">
              <div className="relative min-h-64 flex-1 overflow-hidden bg-black">
                <img
                  src="https://cdn.sanity.io/images/gtd4w1cq/production/2c793619b1047c53463a8e221e942cdac5a56f70-4000x4000.webp?auto=format"
                  alt="Black wireless headphones on dark surface"
                  className="h-full w-full object-cover grayscale contrast-125 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/media:scale-105 group-hover/media:grayscale-0"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-neutral-200 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
                  Audio // 01
                </span>
              </div>

              <Link
                to="/products"
                className="group/shop relative flex items-center justify-between overflow-hidden border-t border-dashed border-white/20 bg-[#0A0A0A] px-6 py-5 font-mono text-[11px] uppercase tracking-[0.2em] text-white transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-black"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/shop:scale-y-100"
                />
                <span className="relative z-10">Shop collection</span>
                <span
                  aria-hidden="true"
                  className="relative z-10 text-base leading-none transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/shop:translate-x-1.5"
                >
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* Info Strip */}
          <div className="mt-6 grid grid-cols-1 divide-y divide-dashed divide-white/20 overflow-hidden rounded-2xl border border-dashed border-white/20 bg-[#0A0A0A] font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-400 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-2.5 px-6 py-4 transition-colors duration-300 hover:bg-white/[0.03] hover:text-white">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
              <span>
                {products.length > 0
                  ? `${products.length} devices in stock`
                  : "Hardware drops updated weekly"}
              </span>
            </div>
            <div className="px-6 py-4 transition-colors duration-300 hover:bg-white/[0.03] hover:text-white">
              Phones, audio &amp; modular accessories
            </div>
            <div className="px-6 py-4 transition-colors duration-300 hover:bg-white/[0.03] hover:text-white">
              Minimal checkout &amp; tracked dispatch
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-dashed border-white/20 pb-6">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
              Index // 04
            </p>
            <h2 className="mt-4 text-3xl font-light leading-none tracking-[-0.03em] text-white sm:text-4xl">
              Featured hardware
            </h2>
          </div>

          <Link
            to="/products"
            className="group/all relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-white/20 bg-white/[0.03] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white transition-[color,border-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white hover:text-black active:scale-95"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/all:scale-100"
            />
            <span className="relative z-10">View all</span>
            <span
              aria-hidden="true"
              className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/all:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
