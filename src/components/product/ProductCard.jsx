import React from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";
import { useWishlistStore } from "../../store/useWishlistStore";
import { useCartStore } from "../../store/useCartStore";

const ProductCard = ({ product }) => {
  const addItem = useCartStore((s) => s.addItem);
  const toggle = useWishlistStore((s) => s.toggle);
  const has = useWishlistStore((s) => s.has(product.id));

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A] text-white transition-colors duration-200 hover:border-white/40">
      <div className="relative overflow-hidden border-b border-dashed border-white/20 bg-black">
        <Link to={`/products/${product.id}`} className="block">
          <img
            src={product.image}
            alt={product.title}
            className="h-56 w-full object-cover grayscale contrast-110 transition-all duration-500 ease-out group-hover:scale-105 group-hover:grayscale-0"
            onError={(e) => {
              e.currentTarget.src = "https://placehold.co/600x400?text=Product";
            }}
          />
        </Link>

        <span className="pointer-events-none absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-neutral-200 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
          {product.category}
        </span>

        <button
          type="button"
          onClick={() => toggle(product)}
          title="Wishlist"
          className={`absolute right-3.5 top-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-colors ${
            has
              ? "border-[#D71921] bg-[#D71921] text-white"
              : "border-white/20 bg-black/75 text-neutral-300 hover:border-white/50 hover:text-white"
          }`}
        >
          <Heart
            size={14}
            strokeWidth={1.9}
            fill={has ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div className="p-5">
          <Link
            to={`/products/${product.id}`}
            className="line-clamp-2 text-sm font-normal leading-snug tracking-[0.01em] text-white transition-colors group-hover:text-neutral-300"
          >
            {product.title}
          </Link>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-dashed border-white/20 px-5 py-4">
          <span className="font-mono text-base font-medium tracking-[0.04em] text-white">
            ${Number(product.price).toFixed(2)}
          </span>

          <button
            type="button"
            onClick={() => addItem(product)}
            title="Add to cart"
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full bg-white px-4 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-black transition-colors hover:bg-[#D71921] hover:text-white"
          >
            <ShoppingCart size={13} strokeWidth={2} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
