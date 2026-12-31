import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Heart, ShoppingCart } from "lucide-react";
import { useWishlistStore } from "../../store/useWishlistStore";
import { useCartStore } from "../../store/useCartStore";

const ProductCard = ({ product }) => {
  const addItem = useCartStore((s) => s.addItem);
  const toggle = useWishlistStore((s) => s.toggle);
  const has = useWishlistStore((s) => s.has(product.id));
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1100);
  };

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A] text-white transition-colors duration-200 hover:border-white/40">
      <div className="relative overflow-hidden border-b border-dashed border-white/20 bg-black">
        <Link to={`/products/${product.id}`} className="block">
          <img
            src={product.image}
            alt={product.title}
            className="h-56 w-full object-cover grayscale contrast-110 transition-all duration-500 ease-out group-hover:scale-105 group-hover:grayscale-0"
            onError={(e) => {
              e.currentTarget.src = "https://placehold.co";
            }}
          />
        </Link>

        <span className="pointer-events-none absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-neutral-200 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
          {product.category}
        </span>

        {/* Wishlist: liquid radial fill from center + silky heart scale */}
        <button
          type="button"
          onClick={() => toggle(product)}
          title="Wishlist"
          className={`group/wish absolute right-3.5 top-3.5 flex h-9 w-9 cursor-pointer items-center justify-center overflow-hidden rounded-full border backdrop-blur-md transition-[border-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-90 ${
            has
              ? "border-[#D71921] text-white shadow-[0_8px_24px_rgba(215,25,33,0.4)]"
              : "border-white/20 bg-black/75 text-neutral-300 hover:border-[#D71921] hover:text-white"
          }`}
        >
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-full bg-[#D71921] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              has ? "scale-100" : "scale-0 group-hover/wish:scale-100"
            }`}
          />
          <Heart
            size={14}
            strokeWidth={1.9}
            fill={has ? "currentColor" : "none"}
            className="relative z-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/wish:scale-115"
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

          {/* Add to Cart: radial spotlight bloom + crisp icon/label crossfade */}
          <button
            type="button"
            onClick={handleAdd}
            title="Add to cart"
            className={`group/cart relative inline-flex h-9 w-[92px] cursor-pointer items-center justify-center overflow-hidden rounded-full font-mono text-[10px] font-medium uppercase tracking-[0.2em] transition-[color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 ${
              added
                ? "bg-[#D71921] text-white shadow-[0_8px_24px_rgba(215,25,33,0.45)]"
                : "bg-white text-black hover:text-white hover:shadow-[0_8px_24px_rgba(215,25,33,0.4)]"
            }`}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D71921] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                added ? "scale-100" : "scale-0 group-hover/cart:scale-100"
              }`}
            />

            <span
              className={`relative z-10 inline-flex items-center gap-2 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                added
                  ? "-translate-y-3 opacity-0"
                  : "translate-y-0 opacity-100"
              }`}
            >
              <ShoppingCart
                size={13}
                strokeWidth={2}
                className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cart:translate-x-0.5"
              />
              <span>Add</span>
            </span>

            <span
              aria-hidden="true"
              className={`absolute z-10 inline-flex items-center gap-1.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                added
                  ? "translate-y-0 opacity-100"
                  : "translate-y-3 opacity-0"
              }`}
            >
              <Check size={13} strokeWidth={2.5} />
              <span>Done</span>
            </span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
