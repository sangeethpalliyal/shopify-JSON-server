import React, { useEffect } from "react";
import { useWishlistStore } from "../../store/useWishlistStore";
import ProductCard from "../../components/product/ProductCard";
import { Link } from "react-router-dom";
import EmptyState from "../../components/common/EmptyState";
import { Heart, ArrowRight } from "lucide-react";
import usePageTitle from "../../hooks/usePageTitle";

const Wishlist = () => {
  const items = useWishlistStore((state) => state.items);
  const fetchWishlist = useWishlistStore((state) => state.fetchWishlist);

  usePageTitle(`Wishlist`);
  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  return (
    <section className="min-h-[calc(100vh-4rem)] w-full bg-black text-white">
      <div className="w-full border-b border-dashed border-white/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div>
            <div className="group/badge inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300 transition-colors duration-300 hover:border-white/35">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
              <Heart
                size={11}
                strokeWidth={1.8}
                className="fill-[#D71921] text-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/badge:scale-115"
              />
              Saved Picks
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <h1 className="text-4xl font-light leading-none tracking-[-0.03em] text-white sm:text-5xl">
                My wishlist
              </h1>
              {items.length > 0 && (
                <span className="rounded-full border border-dashed border-white/20 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 transition-colors duration-300 hover:border-white/35 hover:text-neutral-200">
                  {items.length} {items.length === 1 ? "item" : "items"}
                </span>
              )}
            </div>
          </div>

          <Link
            to="/products"
            className="group/cont relative inline-flex h-10 w-fit items-center gap-2 overflow-hidden rounded-full border border-white/20 bg-white/[0.03] px-5 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-200 transition-[color,border-color,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white hover:text-black active:scale-95"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-white transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cont:scale-100"
            />
            <span className="relative z-10">Continue shopping</span>
            <ArrowRight
              size={13}
              strokeWidth={1.9}
              className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cont:translate-x-1"
            />
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {!items.length ? (
          <div className="rounded-3xl border border-dashed border-white/20 bg-[#0A0A0A] px-6 py-12 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/35">
            <EmptyState
              title="Wishlist is empty"
              message="Tap the heart on a product to save it here."
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((p) => (
              <div
                key={p.id}
                className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
              >
                <ProductCard product={{ ...p, id: p.productId ?? p.id }} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Wishlist;
