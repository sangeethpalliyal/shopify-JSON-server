import React, { act, useEffect, useState } from "react";
import { useProductStore } from "../../store/useProductStore";
import { useFilterStore } from "../../store/useFilterStore";
import ProductCard from "../../components/product/ProductCard";
import { Search, SlidersHorizontal, RotateCcw, Sparkles } from "lucide-react";

const Products = () => {
  const products = useProductStore((state) => state.products);
  const categories = useProductStore((state) => state.categories);
  const fetchProducts = useProductStore((state) => state.fetchProducts);
  const filters = useFilterStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    filters.reset();
    setLoading(true);
    Promise.resolve(fetchProducts()).finally(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [fetchProducts]);

  const searchQuery = (filters.search || "").trim().toLowerCase();
  const activeCategory = (filters.category || "All").toLowerCase();

  let list = products.filter(
    (p) =>
      (p.title || "").toLowerCase().includes(searchQuery) &&
      (activeCategory === "all" ||
        (p.category || "").toLowerCase() === activeCategory) &&
      (filters.minPrice === "" ||
        filters.minPrice == null ||
        Number(p.price) >= Number(filters.minPrice)) &&
      (filters.maxPrice === "" ||
        filters.maxPrice == null ||
        Number(p.price) <= Number(filters.maxPrice)),
  );

  if (filters.sort === "low")
    list = [...list].sort((a, b) => Number(a.price) - Number(b.price));
  if (filters.sort === "high")
    list = [...list].sort((a, b) => Number(b.price) - Number(a.price));
  if (filters.sort === "name")
    list = [...list].sort((a, b) =>
      (a.title || "").localeCompare(b.title || ""),
    );

  return (
    <section className="min-h-[calc(100vh-4rem)] w-full bg-[#0A0A0A] text-white">
      <div className="w-full border-b border-white/15">
        <div className="flex flex-col gap-5 px-6 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#C8F135] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#0A0A0A]">
              <Sparkles size={12} strokeWidth={2.5} />
              Catalog
            </div>

            <div className="mt-4 flex flex-wrap items-baseline gap-4">
              <h1 className="text-4xl font-black uppercase italic leading-none tracking-[-0.04em] text-white sm:text-5xl">
                All products
              </h1>
              <span className="border border-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C8F135]">
                {loading ? "Loading..." : `${list.length} product(s) found`}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={filters.reset}
            className="inline-flex w-fit cursor-pointer items-center gap-2 border border-white/15 bg-[#0F0F0F] px-4 py-2.5 text-[11px] font-black uppercase tracking-[0.18em] text-white transition-colors hover:border-[#C8F135] hover:bg-[#C8F135] hover:text-[#0A0A0A]"
          >
            <RotateCcw size={13} strokeWidth={2.4} />
            Reset filters
          </button>
        </div>

        <div className="border-t border-white/15 bg-[#0F0F0F]">
          <div className="grid grid-cols-1 divide-y divide-white/15 sm:grid-cols-2 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <div className="relative sm:col-span-2 lg:col-span-4">
              <Search
                size={15}
                strokeWidth={2.2}
                className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[#C8F135]"
              />
              <input
                className="w-full bg-transparent py-3.5 pr-4 pl-11 text-sm font-medium text-white placeholder:text-neutral-500 outline-none transition-colors focus:bg-[#0A0A0A]"
                placeholder="Search products..."
                value={filters.search}
                onChange={(e) => filters.setSearch(e.target.value)}
              />
            </div>

            <div className="lg:col-span-2">
              <select
                className="w-full bg-[#0F0F0F] px-4 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white outline-none transition-colors focus:bg-[#0A0A0A]"
                value={filters.category}
                onChange={(e) => filters.setCategory(e.target.value)}
              >
                <option value="All">All</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                className="w-full bg-[#0F0F0F] px-4 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white outline-none transition-colors focus:bg-[#0A0A0A]"
                value={filters.sort}
                onChange={(e) => filters.setSort(e.target.value)}
              >
                <option value="default">Sort by</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
                <option value="name">Name</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <input
                className="w-full bg-transparent px-4 py-3.5 text-sm font-medium text-white placeholder:text-neutral-500 outline-none transition-colors focus:bg-[#0A0A0A]"
                type="number"
                placeholder="Min price"
                value={filters.minPrice}
                onChange={(e) => filters.setMinPrice(e.target.value)}
              />
            </div>

            <div className="lg:col-span-2">
              <input
                className="w-full bg-transparent px-4 py-3.5 text-sm font-medium text-white placeholder:text-neutral-500 outline-none transition-colors focus:bg-[#0A0A0A]"
                type="number"
                placeholder="Max price"
                value={filters.maxPrice}
                onChange={(e) => filters.setMaxPrice(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="flex animate-pulse flex-col border border-white/15 bg-[#0F0F0F]"
              >
                <div className="h-56 w-full border-b border-white/15 bg-white/[0.06]" />
                <div className="p-4 sm:p-5">
                  <div className="h-4 w-3/4 bg-white/[0.08]" />
                  <div className="mt-2 h-4 w-1/2 bg-white/[0.08]" />
                </div>
                <div className="flex items-stretch justify-between border-t border-white/15">
                  <div className="m-3 h-6 w-16 bg-white/[0.08]" />
                  <div className="w-20 border-l border-white/15 bg-white/[0.06]" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {list.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>

            {!list.length && (
              <div className="mx-auto flex max-w-md flex-col items-center border border-white/15 bg-[#0F0F0F] px-6 py-16 text-center">
                <div className="mb-5 flex h-14 w-14 items-center justify-center bg-[#C8F135] text-[#0A0A0A]">
                  <SlidersHorizontal size={22} strokeWidth={2.4} />
                </div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-white">
                  No products match your filters.
                </p>
                <button
                  type="button"
                  onClick={filters.reset}
                  className="mt-6 inline-flex cursor-pointer items-center gap-2 bg-[#C8F135] px-5 py-3 text-[11px] font-black uppercase tracking-[0.18em] text-[#0A0A0A] transition-colors hover:bg-white"
                >
                  <RotateCcw size={13} strokeWidth={2.4} />
                  Reset filters
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default Products;
