import React, { useEffect } from "react";
import { useWishlistStore } from "../../store/useWishlistStore";
import ProductCard from "../../components/product/ProductCard";
import { Link } from "react-router-dom";
import EmptyState from "../../components/common/EmptyState";
import { Heart, ArrowRight } from "lucide-react";

const Wishlist = () => {
  const items = useWishlistStore((state) => state.items);
  const fetchWishlist = useWishlistStore((state) => state.fetchWishlist);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  return (
    <section className="min-h-[calc(100vh-4rem)] w-full bg-black text-white">
      <div className="w-full border-b border-dashed border-white/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
              <Heart size={11} strokeWidth={1.8} className="fill-[#D71921] text-[#D71921]" />
              Saved Picks
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <h1 className="text-4xl font-light leading-none tracking-[-0.03em] text-white sm:text-5xl">
                My wishlist
              </h1>
              {items.length > 0 && (
                <span className="rounded-full border border-dashed border-white/20 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                  {items.length} {items.length === 1 ? "item" : "items"}
                </span>
              )}
            </div>
          </div>

          <Link
            to="/products"
            className="inline-flex h-10 w-fit items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-5 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-200 transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            Continue shopping
            <ArrowRight size={13} strokeWidth={1.9} />
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {!items.length ? (
          <div className="rounded-3xl border border-dashed border-white/20 bg-[#0A0A0A] px-6 py-12">
            <EmptyState
              title="Wishlist is empty"
              message="Tap the heart on a product to save it here."
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((p) => (
              <ProductCard
                key={p.id}
                product={{ ...p, id: p.productId ?? p.id }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Wishlist;
