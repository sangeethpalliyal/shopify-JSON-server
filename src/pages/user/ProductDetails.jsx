import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  ShoppingCart,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";
import { useCartStore } from "../../store/useCartStore";
import { useWishlistStore } from "../../store/useWishlistStore";
import { api } from "../../services/api";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const addItem = useCartStore((state) => state.addItem);
  const toggle = useWishlistStore((state) => state.toggle);
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  const productFetch = async () => {
    try {
      const data = await api.product(id);
      setProduct(data);
    } catch (error) {
      setError("Product not found");
    }
  };

  useEffect(() => {
    productFetch();
  }, [id]);

  if (error)
    return (
      <section className="flex min-h-[calc(100vh-4rem)] w-full items-center justify-center bg-[#0A0A0A] px-6 py-20 text-white">
        <div className="flex w-full max-w-md flex-col items-center border border-white/15 bg-[#0F0F0F] px-8 py-14 text-center">
          <p className="bg-red-950/60 px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-[0.2em] text-red-300">
            404 / Missing
          </p>
          <h1 className="mt-4 text-3xl font-black uppercase italic leading-none tracking-[-0.04em] text-white">
            {error}
          </h1>
          <button
            type="button"
            className="mt-8 inline-flex cursor-pointer items-center gap-2 bg-[#C8F135] px-5 py-3 text-[11px] font-black uppercase tracking-[0.18em] text-[#0A0A0A] transition-colors hover:bg-white"
            onClick={() => navigate("/products")}
          >
            <ArrowLeft size={14} strokeWidth={2.4} />
            Back to products
          </button>
        </div>
      </section>
    );

  if (!product)
    return (
      <section className="flex min-h-[calc(100vh-4rem)] w-full flex-col divide-y divide-white/15 bg-[#0A0A0A] md:flex-row md:divide-x md:divide-y-0">
        <div className="h-96 w-full animate-pulse bg-[#161616] md:h-auto md:w-1/2" />
        <div className="w-full space-y-5 bg-[#0F0F0F] p-10 md:w-1/2 md:p-16">
          <div className="h-5 w-24 animate-pulse bg-white/[0.08]" />
          <div className="h-12 w-3/4 animate-pulse bg-white/[0.08]" />
          <div className="h-24 w-full animate-pulse bg-white/[0.05]" />
        </div>
      </section>
    );

  return (
    <section className="flex min-h-[calc(100vh-4rem)] w-full flex-col divide-y divide-white/15 bg-[#0A0A0A] text-white md:flex-row md:divide-x md:divide-y-0">
      <div className="relative flex w-full items-center justify-center bg-[#161616] p-8 sm:p-12 md:w-1/2 lg:p-16">
        <button
          type="button"
          className="absolute top-0 left-0 inline-flex cursor-pointer items-center gap-2 border-r border-b border-white/15 bg-[#0A0A0A] px-4 py-3 text-[11px] font-black uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#C8F135] hover:text-[#0A0A0A]"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={14} strokeWidth={2.4} />
          Back
        </button>

        <img
          src={product.image}
          alt={product.title}
          className="max-h-[460px] w-full object-contain transition-transform duration-500 hover:scale-105"
          onError={(e) => {
            e.currentTarget.src = "https://placehold.co";
          }}
        />
      </div>

      <div className="flex w-full flex-col justify-center bg-[#0F0F0F] px-7 py-12 sm:px-12 md:w-1/2 lg:px-20">
        <div className="max-w-lg">
          <span className="inline-block bg-[#C8F135] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#0A0A0A]">
            {product.category}
          </span>

          <h1 className="mt-5 text-3xl font-black uppercase italic leading-[1.02] tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
            {product.title}
          </h1>

          <p className="mt-6 text-sm leading-relaxed text-neutral-400 sm:text-base">
            {product.description}
          </p>

          <div className="mt-8 flex items-end justify-between border-t border-white/15 pt-6">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500">
                Total Price
              </p>
              <p className="mt-1 text-4xl font-black italic tracking-[-0.04em] text-white">
                ${Number(product.price).toFixed(2)}
              </p>
            </div>
            <span className="border border-[#C8F135]/40 bg-[#C8F135]/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#C8F135]">
              Ready to ship
            </span>
          </div>

          <div className="mt-7 flex items-stretch border border-white/15">
            <button
              type="button"
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2.5 bg-[#C8F135] px-6 py-4 text-xs font-black uppercase tracking-[0.2em] text-[#0A0A0A] transition-colors hover:bg-white"
              onClick={() => addItem(product)}
            >
              <ShoppingCart size={16} strokeWidth={2.4} />
              Add to cart
            </button>

            <button
              type="button"
              title="Add to wishlist"
              aria-label="Add to wishlist"
              className="flex w-[56px] shrink-0 cursor-pointer items-center justify-center border-l border-white/15 bg-[#0A0A0A] text-white transition-colors hover:bg-white hover:text-[#0A0A0A]"
              onClick={() => toggle(product)}
            >
              <Heart size={18} strokeWidth={2.2} />
            </button>
          </div>

          <dl className="mt-10 grid grid-cols-3 divide-x divide-white/15 border border-white/15 bg-[#0A0A0A] text-left">
            <div className="p-3.5">
              <dt className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-white">
                <Truck size={13} strokeWidth={2.2} className="text-[#C8F135]" />
                Delivery
              </dt>
              <dd className="mt-1 text-[11px] text-neutral-400">
                Tracked dispatch
              </dd>
            </div>
            <div className="p-3.5">
              <dt className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-white">
                <ShieldCheck
                  size={13}
                  strokeWidth={2.2}
                  className="text-[#C8F135]"
                />
                Payment
              </dt>
              <dd className="mt-1 text-[11px] text-neutral-400">
                Safe checkout
              </dd>
            </div>
            <div className="p-3.5">
              <dt className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-white">
                <RotateCcw
                  size={13}
                  strokeWidth={2.2}
                  className="text-[#C8F135]"
                />
                Returns
              </dt>
              <dd className="mt-1 text-[11px] text-neutral-400">
                Simple policy
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
