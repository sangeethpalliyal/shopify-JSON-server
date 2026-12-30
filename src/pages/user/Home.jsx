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
    <div className="min-h-screen w-full bg-[#0A0A0A] text-white">
      <section className="w-full border-b border-white/15 bg-[#0F0F0F]">
        <div className="mx-auto max-w-7xl border-x border-white/15">
          <div className="grid grid-cols-1 divide-y divide-white/15 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <div className="px-6 py-14 sm:px-10 sm:py-20 lg:col-span-8">
              <span className="inline-flex items-center gap-2 bg-[#C8F135] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#0A0A0A]">
                The Everyday Store
              </span>

              <h1 className="mt-6 text-5xl font-black uppercase italic leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
                Good finds.{" "}
                <span className="text-[#C8F135]">Great prices.</span>
              </h1>

              <p className="mt-6 max-w-lg text-sm font-medium leading-relaxed text-neutral-400 sm:text-base">
                Discover useful things for your everyday life, all in one place.
              </p>
            </div>

            <div className="flex flex-col justify-between bg-[#0A0A0A] lg:col-span-4">
              <div className="relative min-h-64 flex-1 overflow-hidden bg-[#161616]">
                <img
                  src="https://images.unsplash.com/photo-1599955050928-c15ca465b8e6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                  alt="Black wireless headphones on dark surface"
                  className="h-full w-full object-cover"
                />
              </div>

              <Link
                to="/products"
                className="flex items-center justify-between border-t border-white/15 bg-[#C8F135] px-6 py-5 text-xs font-black uppercase tracking-[0.2em] text-[#0A0A0A] transition-colors hover:bg-white sm:px-8"
              >
                <span>Shop collection</span>
                <span aria-hidden="true" className="text-base leading-none">
                  →
                </span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/15 border-t border-white/15 bg-[#0A0A0A] text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-400 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="px-6 py-4 sm:px-8">
              {products.length > 0
                ? `${products.length} curated items in stock`
                : "Fresh picks updated regularly"}
            </div>
            <div className="px-6 py-4 sm:px-8">
              Everyday utility &amp; lasting value
            </div>
            <div className="px-6 py-4 sm:px-8">
              Simple browsing &amp; fast checkout
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-5">
          <div>
            <p className="inline-block bg-[#C8F135] px-2 py-0.5 text-[10px] font-black uppercase tracking-[0.2em] text-[#0A0A0A]">
              Handpicked edit
            </p>
            <h2 className="mt-3 text-3xl font-black uppercase italic leading-none tracking-[-0.04em] text-white sm:text-4xl">
              Featured products
            </h2>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 border border-white/15 bg-[#0F0F0F] px-5 py-3 text-[11px] font-black uppercase tracking-[0.18em] text-white transition-colors hover:border-[#C8F135] hover:bg-[#C8F135] hover:text-[#0A0A0A]"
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
