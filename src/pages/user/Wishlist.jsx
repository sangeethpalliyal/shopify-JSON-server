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
    <section className="min-h-[calc(100vh-4rem)] w-full bg-[#0A0A0A] text-white">
      <div className="w-full border-b border-white/15">
        <div className="flex flex-col gap-5 px-6 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#C8F135] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#0A0A0A]">
              <Heart size={12} strokeWidth={2.5} className="fill-[#0A0A0A]" />
              Saved Picks
            </div>

            <div className="mt-4 flex flex-wrap items-baseline gap-4">
              <h1 className="text-4xl font-black uppercase italic leading-none tracking-[-0.04em] text-white sm:text-5xl">
                My wishlist
              </h1>
              {items.length > 0 && (
                <span className="border border-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C8F135]">
                  {items.length} {items.length === 1 ? "item" : "items"}
                </span>
              )}
            </div>
          </div>

          <Link
            to="/products"
            className="inline-flex w-fit items-center gap-2 border border-white/15 bg-[#0F0F0F] px-5 py-3 text-[11px] font-black uppercase tracking-[0.18em] text-white transition-colors hover:border-[#C8F135] hover:bg-[#C8F135] hover:text-[#0A0A0A]"
          >
            Continue shopping
            <ArrowRight size={14} strokeWidth={2.4} />
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!items.length ? (
          <div className="py-12">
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
