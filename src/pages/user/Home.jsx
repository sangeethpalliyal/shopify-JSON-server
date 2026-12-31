import React, { useEffect } from "react";
import { useProductStore } from "../../store/useProductStore";
import ProductCard from "../../components/product/ProductCard";
import { Link } from "react-router-dom";

const Home = () => {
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
            <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#0A0A0A] p-8 sm:p-12 lg:col-span-8">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
                  nStore // Hardware Drop
                </span>

                <h1 className="mt-8 text-5xl font-light leading-[0.98] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
                  Pure tech.{" "}
                  <span className="font-mono text-neutral-500">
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
                  className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-black transition-colors hover:bg-[#D71921] hover:text-white"
                >
                  <span>Explore devices</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <span className="rounded-full border border-dashed border-white/20 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                  Series (03) // Ready
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A] lg:col-span-4">
              <div className="relative min-h-64 flex-1 overflow-hidden bg-black">
                <img
                  src="https://cdn.sanity.io/images/gtd4w1cq/production/2c793619b1047c53463a8e221e942cdac5a56f70-4000x4000.webp?auto=format"
                  alt="Black wireless headphones on dark surface"
                  className="h-full w-full object-cover grayscale contrast-125 transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-neutral-200 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
                  Audio // 01
                </span>
              </div>

              <Link
                to="/products"
                className="flex items-center justify-between border-t border-dashed border-white/20 bg-[#0A0A0A] px-6 py-5 font-mono text-[11px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-black"
              >
                <span>Shop collection</span>
                <span aria-hidden="true" className="text-base leading-none">
                  →
                </span>
              </Link>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 divide-y divide-dashed divide-white/20 rounded-2xl border border-dashed border-white/20 bg-[#0A0A0A] font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-400 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="flex items-center gap-2.5 px-6 py-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
              <span>
                {products.length > 0
                  ? `${products.length} devices in stock`
                  : "Hardware drops updated weekly"}
              </span>
            </div>
            <div className="px-6 py-4">
              Phones, audio &amp; modular accessories
            </div>
            <div className="px-6 py-4">
              Minimal checkout &amp; tracked dispatch
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-dashed border-white/20 pb-6">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
              Index // 04
            </p>
            <h2 className="mt-4 text-3xl font-light leading-none tracking-[-0.03em] text-white sm:text-4xl">
              Featured hardware
            </h2>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            <span>View all</span>
            <span aria-hidden="true">→</span>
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
