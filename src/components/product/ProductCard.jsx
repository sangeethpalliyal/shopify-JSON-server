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
    <article className="group relative flex h-full flex-col border border-white/15 bg-[#0F0F0F] text-white transition-colors duration-200 hover:border-[#C8F135]">
      <div className="relative overflow-hidden border-b border-white/15 bg-[#161616]">
        <Link to={`/products/${product.id}`} className="block">
          <img
            src={product.image}
            alt={product.title}
            className="h-56 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.src = "https://placehold.co/600x400?text=Product";
            }}
          />
        </Link>

        <span className="pointer-events-none absolute top-0 left-0 bg-[#C8F135] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#0A0A0A]">
          {product.category}
        </span>

        <button
          type="button"
          onClick={() => toggle(product)}
          title="Wishlist"
          className={`absolute top-0 right-0 flex h-10 w-10 cursor-pointer items-center justify-center border-b border-l border-white/15 transition-colors ${
            has
              ? "bg-[#C8F135] text-[#0A0A0A]"
              : "bg-[#0A0A0A]/85 text-neutral-300 hover:bg-white hover:text-[#0A0A0A]"
          }`}
        >
          <Heart
            size={16}
            strokeWidth={2.2}
            fill={has ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div className="p-4 sm:p-5">
          <Link
            to={`/products/${product.id}`}
            className="line-clamp-2 text-sm font-extrabold uppercase leading-snug tracking-[0.04em] text-white transition-colors group-hover:text-[#C8F135]"
          >
            {product.title}
          </Link>
        </div>

        <div className="flex items-stretch justify-between border-t border-white/15">
          <span className="flex items-center px-4 py-3 text-lg font-black italic tracking-[-0.03em] text-white sm:px-5">
            ${Number(product.price).toFixed(2)}
          </span>

          <button
            type="button"
            onClick={() => addItem(product)}
            title="Add to cart"
            className="inline-flex cursor-pointer items-center gap-2 border-l border-white/15 bg-[#C8F135] px-5 py-3 text-[11px] font-black uppercase tracking-[0.18em] text-[#0A0A0A] transition-colors hover:bg-white"
          >
            <ShoppingCart size={14} strokeWidth={2.4} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
