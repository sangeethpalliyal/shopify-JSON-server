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
      <section className="flex min-h-[calc(100vh-4rem)] w-full items-center justify-center bg-black px-6 py-20 text-white">
        <div className="flex w-full max-w-md flex-col items-center rounded-3xl border border-dashed border-white/20 bg-[#0A0A0A] px-8 py-14 text-center">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-[#D71921]/40 bg-[#D71921]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#ff6b70]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
            404 // Missing
          </p>
          <h1 className="mt-5 text-3xl font-light leading-none tracking-[-0.03em] text-white">
            {error}
          </h1>
          <button
            type="button"
            className="mt-8 inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-white px-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-black transition-colors hover:bg-[#D71921] hover:text-white"
            onClick={() => navigate("/products")}
          >
            <ArrowLeft size={14} strokeWidth={2} />
            Back to products
          </button>
        </div>
      </section>
    );

  if (!product)
    return (
      <section className="min-h-[calc(100vh-4rem)] w-full bg-black px-4 py-10 sm:px-6">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="aspect-square w-full animate-pulse rounded-3xl border border-white/15 bg-[#0A0A0A] lg:col-span-6" />
          <div className="flex flex-col justify-center space-y-5 rounded-3xl border border-white/15 bg-[#0A0A0A] p-8 sm:p-12 lg:col-span-6">
            <div className="h-6 w-28 animate-pulse rounded-full bg-white/[0.08]" />
            <div className="h-12 w-3/4 animate-pulse rounded-2xl bg-white/[0.08]" />
            <div className="h-24 w-full animate-pulse rounded-2xl bg-white/[0.05]" />
          </div>
        </div>
      </section>
    );

  return (
    <section className="min-h-[calc(100vh-4rem)] w-full bg-black text-white">
      <div className="w-full border-b border-dashed border-white/20">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <button
            type="button"
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-4 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-200 transition-colors hover:border-white hover:bg-white hover:text-black"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={13} strokeWidth={1.9} />
            Back
          </button>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
            ID // {product.id}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A] p-5 sm:p-8 lg:col-span-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-neutral-300">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
                {product.category}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                1:1 // Frame
              </span>
            </div>

            <div className="relative mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-2xl border border-dashed border-white/15 bg-black">
              <img
                src={product.image}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-2xl"
              />
              <div className="relative z-10 flex h-full w-full items-center justify-center p-6 sm:p-8">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full rounded-xl object-contain transition-transform duration-500 ease-out hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co";
                  }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#0A0A0A] p-7 sm:p-10 lg:col-span-6 lg:p-12">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
                {product.category}
              </span>

              <h1 className="mt-5 text-3xl font-light leading-[1.06] tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
                {product.title}
              </h1>

              <p className="mt-5 font-mono text-xs leading-relaxed tracking-[0.03em] text-neutral-400 sm:text-sm">
                {product.description}
              </p>

              <div className="mt-8 flex items-end justify-between border-t border-dashed border-white/20 pt-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                    Total Price
                  </p>
                  <p className="mt-1.5 font-mono text-3xl font-medium tracking-[0.02em] text-white sm:text-4xl">
                    ${Number(product.price).toFixed(2)}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
                  Ready to ship
                </span>
              </div>

              <div className="mt-7 flex items-center gap-3">
                <button
                  type="button"
                  className="inline-flex h-12 flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-white px-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-black transition-colors hover:bg-[#D71921] hover:text-white"
                  onClick={() => addItem(product)}
                >
                  <ShoppingCart size={15} strokeWidth={2} />
                  Add to cart
                </button>

                <button
                  type="button"
                  title="Add to wishlist"
                  aria-label="Add to wishlist"
                  className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black text-white transition-colors hover:border-[#D71921] hover:bg-[#D71921]"
                  onClick={() => toggle(product)}
                >
                  <Heart size={17} strokeWidth={1.9} />
                </button>
              </div>
            </div>

            <dl className="mt-10 grid grid-cols-1 divide-y divide-dashed divide-white/20 rounded-2xl border border-dashed border-white/20 bg-black text-left sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="p-4">
                <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
                  <Truck
                    size={12}
                    strokeWidth={1.9}
                    className="text-[#D71921]"
                  />
                  Delivery
                </dt>
                <dd className="mt-1 font-mono text-[10px] text-neutral-400">
                  Tracked dispatch
                </dd>
              </div>
              <div className="p-4">
                <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
                  <ShieldCheck
                    size={12}
                    strokeWidth={1.9}
                    className="text-[#D71921]"
                  />
                  Payment
                </dt>
                <dd className="mt-1 font-mono text-[10px] text-neutral-400">
                  Safe checkout
                </dd>
              </div>
              <div className="p-4">
                <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
                  <RotateCcw
                    size={12}
                    strokeWidth={1.9}
                    className="text-[#D71921]"
                  />
                  Returns
                </dt>
                <dd className="mt-1 font-mono text-[10px] text-neutral-400">
                  Simple policy
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
