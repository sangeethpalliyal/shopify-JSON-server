import React, { act, useEffect, useState } from 'react'
import { useProductStore } from '../../store/useProductStore'
import { useFilterStore } from '../../store/useFilterStore';
import ProductCard from '../../components/product/ProductCard';
import { Search, SlidersHorizontal, RotateCcw, Sparkles } from "lucide-react";
const Products = () => {
    const products = useProductStore((state) => state.products);
    const categories = useProductStore((state) => state.categories);
    const fetchProducts = useProductStore((state) => state.fetchProducts);
    const filters = useFilterStore();
    const [loading,setLoading] = useState(true);

    useEffect(() => {
        let active = true;
        filters.reset();
        setLoading(true);
        Promise.resolve(fetchProducts()).finally(() => {
            if(active) setLoading(false)
        });
    return() => {
        active = false;
    }
    },[fetchProducts]);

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
        Number(p.price) <= Number(filters.maxPrice))
  );

   if (filters.sort === "low")
    list = [...list].sort((a, b) => Number(a.price) - Number(b.price));
  if (filters.sort === "high")
    list = [...list].sort((a, b) => Number(b.price) - Number(a.price));
  if (filters.sort === "name")
    list = [...list].sort((a, b) =>
      (a.title || "").localeCompare(b.title || "")
    );
  return (
    <section className="min-h-[calc(100vh-4rem)] w-full bg-slate-50/70">
      <div className="w-full border-b border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6 lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-blue-600" />
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.2em] text-blue-600 uppercase">
                <Sparkles size={13} />
                Catalog
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-baseline gap-3">
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                All products
              </h1>
              <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-white">
                {loading ? "Loading..." : `${list.length} product(s) found`}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={filters.reset}
            className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-950 hover:bg-slate-950 hover:text-white active:scale-[0.99]"
          >
            <RotateCcw size={13} />
            Reset filters
          </button>
        </div>

        <div className="border-t border-slate-100 bg-slate-50/60">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
              <div className="relative sm:col-span-2 lg:col-span-4">
                <Search
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
                />
                <input
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-950 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
                  placeholder="Search products..."
                  value={filters.search}
                  onChange={(e) => filters.setSearch(e.target.value)}
                />
              </div>

              <div className="lg:col-span-2">
                <select
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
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
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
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
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
                  type="number"
                  placeholder="Min price"
                  value={filters.minPrice}
                  onChange={(e) => filters.setMinPrice(e.target.value)}
                />
              </div>

              <div className="lg:col-span-2">
                <input
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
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

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="flex animate-pulse flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2.5 shadow-sm"
              >
                <div className="h-56 w-full rounded-2xl bg-slate-200" />
                <div className="px-2 pt-4 pb-1.5">
                  <div className="h-4 w-3/4 rounded-md bg-slate-200" />
                  <div className="mt-2 h-4 w-1/2 rounded-md bg-slate-200" />
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <div className="h-6 w-16 rounded-md bg-slate-200" />
                    <div className="h-8 w-16 rounded-xl bg-slate-200" />
                  </div>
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
              <div className="mx-auto flex max-w-md flex-col items-center px-6 py-16 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-950 text-white shadow-lg shadow-slate-950/15 ring-8 ring-slate-200/70">
                  <SlidersHorizontal size={22} />
                </div>
                <p className="text-lg font-extrabold tracking-tight text-slate-950">
                  No products match your filters.
                </p>
                <button
                  type="button"
                  onClick={filters.reset}
                  className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-600"
                >
                  <RotateCcw size={13} />
                  Reset filters
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}

export default Products