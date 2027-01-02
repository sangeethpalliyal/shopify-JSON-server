import React, { useEffect, useState } from "react";
import { useProductStore } from "../../store/useProductStore";
import { useFilterStore } from "../../store/useFilterStore";
import ProductCard from "../../components/product/ProductCard";
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  Sparkles,
  ChevronDown,
  Check,
} from "lucide-react";
import usePageTitle from "../../hooks/usePageTitle";

const Products = () => {
  const products = useProductStore((state) => state.products);
  const categories = useProductStore((state) => state.categories);
  const fetchProducts = useProductStore((state) => state.fetchProducts);
  const filters = useFilterStore();
  const [loading, setLoading] = useState(true);
  const [openMenu, setOpenMenu] = useState(null);

  usePageTitle(`Prodcuts (${products.length})`)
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

  const sortOptions = [
    { value: "default", label: "Sort by" },
    { value: "low", label: "Price: low to high" },
    { value: "high", label: "Price: high to low" },
    { value: "name", label: "Name" },
  ];

  const categoryOptions = [
    { value: "All", label: "All" },
    ...categories.map((c) => ({ value: c.name, label: c.name })),
  ];

  const activeSortLabel =
    sortOptions.find((o) => o.value === filters.sort)?.label || "Sort by";

  return (
    <section
      className="min-h-[calc(100vh-4rem)] w-full bg-black text-white"
      onClick={() => {
        if (openMenu) setOpenMenu(null);
      }}
    >
      <div className="w-full border-b border-dashed border-white/20">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300 transition-colors duration-300 hover:border-white/35">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
                <Sparkles size={11} strokeWidth={1.8} />
                Catalog // Index
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <h1 className="text-4xl font-light leading-none tracking-[-0.03em] text-white sm:text-5xl">
                  All Products
                </h1>
                <span
                  key={loading ? "loading" : list.length}
                  className="rounded-full border border-dashed border-white/20 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 transition-colors duration-300 hover:border-white/35 hover:text-neutral-200"
                >
                  {loading ? "Scanning..." : `${list.length} product(s) found`}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setOpenMenu(null);
                filters.reset();
              }}
              className="group/reset relative inline-flex h-10 w-fit cursor-pointer items-center gap-2 overflow-hidden rounded-full border border-white/20 bg-white/[0.03] px-5 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-200 transition-[color,border-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white hover:text-black active:scale-95"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/reset:scale-100"
              />
              <RotateCcw
                size={13}
                strokeWidth={1.9}
                className="relative z-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/reset:-rotate-180"
              />
              <span className="relative z-10">Reset filters</span>
            </button>
          </div>

          <div className="mt-8 rounded-2xl border border-white/15 bg-[#0A0A0A] transition-colors duration-300 focus-within:border-white/35 hover:border-white/25">
            <div className="grid grid-cols-1 divide-y divide-dashed divide-white/20 sm:grid-cols-2 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              <div className="group/search relative sm:col-span-2 lg:col-span-4">
                <Search
                  size={14}
                  strokeWidth={1.9}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within/search:scale-110"
                />
                <input
                  className="w-full rounded-t-2xl bg-transparent py-3.5 pl-11 pr-4 font-mono text-xs text-white placeholder:text-neutral-500 outline-none transition-colors duration-300 focus:bg-white/[0.03] lg:rounded-l-2xl lg:rounded-tr-none"
                  placeholder="Search devices..."
                  value={filters.search}
                  onChange={(e) => filters.setSearch(e.target.value)}
                />
              </div>

              <div
                className="relative lg:col-span-2"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenMenu(openMenu === "category" ? null : "category")
                  }
                  className="flex w-full cursor-pointer items-center justify-between gap-2 bg-transparent px-4 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-200 outline-none transition-colors duration-300 hover:bg-white/[0.03]"
                >
                  <span className="truncate">{filters.category || "All"}</span>
                  <ChevronDown
                    size={14}
                    strokeWidth={1.9}
                    className={`shrink-0 text-neutral-400 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      openMenu === "category" ? "rotate-180 text-[#D71921]" : ""
                    }`}
                  />
                </button>

                <div
                  aria-hidden={openMenu !== "category"}
                  className={`absolute left-0 right-0 top-full z-30 mt-2 origin-top rounded-2xl border border-white/20 bg-[#0A0A0A]/95 p-1.5 shadow-2xl backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    openMenu === "category"
                      ? "translate-y-0 scale-100 opacity-100"
                      : "pointer-events-none -translate-y-2 scale-95 opacity-0"
                  }`}
                >
                  {categoryOptions.map((opt) => {
                    const selected =
                      (filters.category || "All").toLowerCase() ===
                      opt.value.toLowerCase();
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        tabIndex={openMenu === "category" ? 0 : -1}
                        onClick={() => {
                          filters.setCategory(opt.value);
                          setOpenMenu(null);
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          selected
                            ? "bg-white text-black"
                            : "text-neutral-300 hover:translate-x-0.5 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <span className="truncate">{opt.label}</span>
                        {selected && (
                          <Check
                            size={12}
                            strokeWidth={2.4}
                            className="shrink-0 text-[#D71921]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                className="relative lg:col-span-2"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenMenu(openMenu === "sort" ? null : "sort")
                  }
                  className="flex w-full cursor-pointer items-center justify-between gap-2 bg-transparent px-4 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-200 outline-none transition-colors duration-300 hover:bg-white/[0.03]"
                >
                  <span className="truncate">{activeSortLabel}</span>
                  <ChevronDown
                    size={14}
                    strokeWidth={1.9}
                    className={`shrink-0 text-neutral-400 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      openMenu === "sort" ? "rotate-180 text-[#D71921]" : ""
                    }`}
                  />
                </button>

                <div
                  aria-hidden={openMenu !== "sort"}
                  className={`absolute left-0 right-0 top-full z-30 mt-2 origin-top rounded-2xl border border-white/20 bg-[#0A0A0A]/95 p-1.5 shadow-2xl backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    openMenu === "sort"
                      ? "translate-y-0 scale-100 opacity-100"
                      : "pointer-events-none -translate-y-2 scale-95 opacity-0"
                  }`}
                >
                  {sortOptions.map((opt) => {
                    const selected = filters.sort === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        tabIndex={openMenu === "sort" ? 0 : -1}
                        onClick={() => {
                          filters.setSort(opt.value);
                          setOpenMenu(null);
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          selected
                            ? "bg-white text-black"
                            : "text-neutral-300 hover:translate-x-0.5 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <span className="truncate">{opt.label}</span>
                        {selected && (
                          <Check
                            size={12}
                            strokeWidth={2.4}
                            className="shrink-0 text-[#D71921]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-2">
                <input
                  className="w-full bg-transparent px-4 py-3.5 font-mono text-xs text-white placeholder:text-neutral-500 outline-none transition-colors duration-300 focus:bg-white/[0.03]"
                  type="number"
                  placeholder="Min price"
                  value={filters.minPrice}
                  onChange={(e) => filters.setMinPrice(e.target.value)}
                />
              </div>

              <div className="lg:col-span-2">
                <input
                  className="w-full rounded-b-2xl bg-transparent px-4 py-3.5 font-mono text-xs text-white placeholder:text-neutral-500 outline-none transition-colors duration-300 focus:bg-white/[0.03] lg:rounded-r-2xl lg:rounded-bl-none"
                  type="number"
                  placeholder="Max price"
                  value={filters.maxPrice}
                  onChange={(e) => filters.setMaxPrice(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="flex animate-pulse flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A]"
              >
                <div className="h-56 w-full border-b border-dashed border-white/20 bg-white/[0.05]" />
                <div className="p-5">
                  <div className="h-3.5 w-3/4 rounded-full bg-white/[0.08]" />
                  <div className="mt-2.5 h-3.5 w-1/2 rounded-full bg-white/[0.06]" />
                </div>
                <div className="flex items-center justify-between border-t border-dashed border-white/20 px-5 py-4">
                  <div className="h-5 w-16 rounded-full bg-white/[0.08]" />
                  <div className="h-9 w-20 rounded-full bg-white/[0.06]" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {list.map((p) => (
                <div
                  key={p.id}
                  className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
                >
                  <ProductCard product={p} />
                </div>
              ))}
            </div>

            {!list.length && (
              <div className="group/empty mx-auto flex max-w-md flex-col items-center rounded-3xl border border-dashed border-white/20 bg-[#0A0A0A] px-6 py-16 text-center transition-colors duration-300 hover:border-white/35">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black text-[#D71921] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/empty:rotate-12 group-hover/empty:scale-110">
                  <SlidersHorizontal size={20} strokeWidth={1.9} />
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-200">
                  No products match your filters.
                </p>
                <button
                  type="button"
                  onClick={filters.reset}
                  className="group/reset-empty relative mt-6 inline-flex h-10 cursor-pointer items-center gap-2 overflow-hidden rounded-full bg-white px-5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-black transition-[color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white hover:shadow-[0_8px_24px_rgba(215,25,33,0.4)] active:scale-95"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/reset-empty:scale-100"
                  />
                  <RotateCcw
                    size={13}
                    strokeWidth={1.9}
                    className="relative z-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/reset-empty:-rotate-180"
                  />
                  <span className="relative z-10">Reset filters</span>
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
