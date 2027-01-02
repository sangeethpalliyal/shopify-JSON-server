import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  Heart,
  ShoppingCart,
  ShieldCheck,
  Truck,
  RotateCcw,
} from "lucide-react";
import { useCartStore } from "../../store/useCartStore";
import { useWishlistStore } from "../../store/useWishlistStore";
import { api } from "../../services/api";
import usePageTitle from "../../hooks/usePageTitle";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const addItem = useCartStore((state) => state.addItem);
  const toggle = useWishlistStore((state) => state.toggle);
  const has = useWishlistStore((state) => state.has(productIdOrId(id)));
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  usePageTitle(error || product?.title || "Loading...")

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

  const handleAdd = () => {
    if (!product) return;
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1100);
  };

  if (error)
    return (
      <section className="flex min-h-[calc(100vh-4rem)] w-full items-center justify-center bg-black px-6 py-20 text-white">
        <div className="flex w-full max-w-md flex-col items-center rounded-3xl border border-dashed border-white/20 bg-[#0A0A0A] px-8 py-14 text-center transition-colors duration-300 hover:border-white/35">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-[#D71921]/40 bg-[#D71921]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#ff6b70]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
            404 // Missing
          </p>
          <h1 className="mt-5 text-3xl font-light leading-none tracking-[-0.03em] text-white">
            {error}
          </h1>
          <button
            type="button"
            className="group/back404 relative mt-8 inline-flex h-11 cursor-pointer items-center gap-2 overflow-hidden rounded-full bg-white px-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-black transition-[color,box-shadow,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white hover:shadow-[0_8px_24px_rgba(215,25,33,0.4)] active:scale-95"
            onClick={() => navigate("/products")}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/back404:scale-100"
            />
            <ArrowLeft
              size={14}
              strokeWidth={2}
              className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/back404:-translate-x-1"
            />
            <span className="relative z-10">Back to products</span>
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
            className="group/back relative inline-flex h-9 cursor-pointer items-center gap-2 overflow-hidden rounded-full border border-white/20 bg-white/[0.03] px-4 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-200 transition-[color,border-color,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white hover:text-black active:scale-95"
            onClick={() => navigate(-1)}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-white transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/back:scale-100"
            />
            <ArrowLeft
              size={13}
              strokeWidth={1.9}
              className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/back:-translate-x-1"
            />
            <span className="relative z-10">Back</span>
          </button>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
            ID // {product.id}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="group/stage relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A] p-5 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/35 sm:p-8 lg:col-span-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-neutral-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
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
                className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-2xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/stage:scale-125 group-hover/stage:opacity-35"
              />
              <div className="relative z-10 flex h-full w-full items-center justify-center p-6 sm:p-8">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full rounded-xl object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/stage:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = "https://placehold.co";
                  }}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#0A0A0A] p-7 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/35 sm:p-10 lg:col-span-6 lg:p-12">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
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
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
                  Ready to ship
                </span>
              </div>

              <div className="mt-7 flex items-center gap-3">
                <button
                  type="button"
                  className={`group/cart relative inline-flex h-12 flex-1 cursor-pointer items-center justify-center overflow-hidden rounded-full px-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] transition-[color,box-shadow,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 ${
                    added
                      ? "bg-[#D71921] text-white shadow-[0_10px_28px_rgba(215,25,33,0.45)]"
                      : "bg-white text-black hover:text-white hover:shadow-[0_10px_28px_rgba(215,25,33,0.4)]"
                  }`}
                  onClick={handleAdd}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D71921] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      added ? "scale-100" : "scale-0 group-hover/cart:scale-100"
                    }`}
                  />

                  <span
                    className={`relative z-10 inline-flex items-center gap-2.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      added
                        ? "-translate-y-3 opacity-0"
                        : "translate-y-0 opacity-100"
                    }`}
                  >
                    <ShoppingCart
                      size={15}
                      strokeWidth={2}
                      className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cart:translate-x-0.5"
                    />
                    <span>Add to cart</span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={`absolute z-10 inline-flex items-center gap-2 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      added
                        ? "translate-y-0 opacity-100"
                        : "translate-y-3 opacity-0"
                    }`}
                  >
                    <Check size={15} strokeWidth={2.5} />
                    <span>Added to cart</span>
                  </span>
                </button>

                <button
                  type="button"
                  title="Add to wishlist"
                  aria-label="Add to wishlist"
                  className={`group/wish relative flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border transition-[border-color,box-shadow,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-90 ${
                    has
                      ? "border-[#D71921] text-white shadow-[0_8px_24px_rgba(215,25,33,0.4)]"
                      : "border-white/20 bg-black text-white hover:border-[#D71921]"
                  }`}
                  onClick={() => toggle(product)}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D71921] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      has ? "scale-100" : "scale-0 group-hover/wish:scale-100"
                    }`}
                  />
                  <Heart
                    size={17}
                    strokeWidth={1.9}
                    fill={has ? "currentColor" : "none"}
                    className="relative z-10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/wish:scale-115"
                  />
                </button>
              </div>
            </div>

            <dl className="mt-10 grid grid-cols-1 divide-y divide-dashed divide-white/20 overflow-hidden rounded-2xl border border-dashed border-white/20 bg-black text-left sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="group/meta p-4 transition-colors duration-300 hover:bg-white/[0.03]">
                <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
                  <Truck
                    size={12}
                    strokeWidth={1.9}
                    className="text-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/meta:translate-x-0.5"
                  />
                  Delivery
                </dt>
                <dd className="mt-1 font-mono text-[10px] text-neutral-400">
                  Tracked dispatch
                </dd>
              </div>
              <div className="group/meta p-4 transition-colors duration-300 hover:bg-white/[0.03]">
                <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
                  <ShieldCheck
                    size={12}
                    strokeWidth={1.9}
                    className="text-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/meta:scale-115"
                  />
                  Payment
                </dt>
                <dd className="mt-1 font-mono text-[10px] text-neutral-400">
                  Safe checkout
                </dd>
              </div>
              <div className="group/meta p-4 transition-colors duration-300 hover:bg-white/[0.03]">
                <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
                  <RotateCcw
                    size={12}
                    strokeWidth={1.9}
                    className="text-[#D71921] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/meta:-rotate-180"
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

const productIdOrId = (id) => (Number.isNaN(Number(id)) ? id : Number(id));

export default ProductDetails;
