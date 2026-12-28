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
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-900/10">
      <div className="relative overflow-hidden rounded-2xl bg-slate-100">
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

        <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-white/60 bg-white/85 px-2.5 py-1 text-[10px] font-semibold tracking-widest text-slate-700 uppercase backdrop-blur-md">
          {product.category}
        </span>

        <button
          type="button"
          onClick={() => toggle(product)}
          title="Wishlist"
          className={`absolute top-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition active:scale-95 ${
            has
              ? "border-red-200 bg-red-50/95 text-red-500 shadow-sm"
              : "border-white/60 bg-white/85 text-slate-600 hover:bg-white hover:text-red-500"
          }`}
        >
          <Heart size={16} fill={has ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between px-2 pt-4 pb-1.5">
        <Link
          to={`/products/${product.id}`}
          className="line-clamp-2 text-base font-semibold leading-snug text-slate-900 transition-colors group-hover:text-blue-600"
        >
          {product.title}
        </Link>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <span className="text-lg font-extrabold tracking-tight text-slate-950">
            ${Number(product.price).toFixed(2)}
          </span>

          <button
            type="button"
            onClick={() => addItem(product)}
            title="Add to cart"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-600 active:scale-95"
          >
            <ShoppingCart size={15} />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
