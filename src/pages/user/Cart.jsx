import React, { useEffect } from "react";
import { useCartStore } from "../../store/useCartStore";
import { Link } from "react-router-dom";
import EmptyState from "../../components/common/EmptyState";
import {
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import usePageTitle from "../../hooks/usePageTitle";

const Cart = () => {
  const items = useCartStore((state) => state.items);
  const fetchCart = useCartStore((state) => state.fetchCart);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const total = useCartStore((state) => state.total);

  usePageTitle("My cart")

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  if (!items.length)
    return (
      <section className="min-h-[calc(100vh-4rem)] w-full bg-black text-white">
        <div className="w-full border-b border-dashed border-white/20">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300 transition-colors duration-300 hover:border-white/35">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
              <ShoppingBag size={11} strokeWidth={1.8} />
              Your Bag
            </div>
            <h1 className="mt-5 text-4xl font-light leading-none tracking-[-0.03em] text-white sm:text-5xl">
              Shopping cart
            </h1>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-12 sm:px-6">
          <EmptyState
            title="Your cart is empty"
            message="Browse products and add something you like."
          />
          <Link
            to="/products"
            className="group/browse relative mt-6 inline-flex h-11 items-center gap-2.5 overflow-hidden rounded-full bg-white px-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-black transition-[color,box-shadow,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white hover:shadow-[0_10px_28px_rgba(215,25,33,0.45)] active:scale-95"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/browse:scale-100"
            />
            <span className="relative z-10">Browse products</span>
            <ArrowRight
              size={14}
              strokeWidth={2}
              className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/browse:translate-x-1"
            />
          </Link>
        </div>
      </section>
    );

  return (
    <section className="min-h-[calc(100vh-4rem)] w-full bg-black text-white">
      <div className="w-full border-b border-dashed border-white/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300 transition-colors duration-300 hover:border-white/35">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
              <ShoppingBag size={11} strokeWidth={1.8} />
              Your Bag
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <h1 className="text-4xl font-light leading-none tracking-[-0.03em] text-white sm:text-5xl">
                Shopping cart
              </h1>
              <span className="rounded-full border border-dashed border-white/20 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 transition-colors duration-300 hover:border-white/35 hover:text-neutral-200">
                {items.length} {items.length === 1 ? "item" : "items"}
              </span>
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

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-start">
        <div className="w-full flex-1 divide-y divide-dashed divide-white/20 overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30">
          {items.map((item) => (
            <div
              key={item.id}
              className="group/row flex flex-wrap items-center gap-4 p-5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.02] sm:gap-6 sm:p-6"
            >
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-black transition-colors duration-300 group-hover/row:border-white/35">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover grayscale contrast-110 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/row:scale-105 group-hover/row:grayscale-0"
                />
              </div>

              <div className="min-w-44 flex-1">
                <h3 className="text-sm font-normal leading-snug tracking-[0.01em] text-white transition-colors duration-300 group-hover/row:text-neutral-200">
                  {item.title}
                </h3>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400">
                  ${Number(item.price).toFixed(2)} each
                </p>
                <p className="mt-2 font-mono text-base font-medium tracking-[0.04em] text-white">
                  ${(Number(item.price) * item.quantity).toFixed(2)}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-white/15 bg-black p-1 transition-colors duration-300 group-hover/row:border-white/30">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={item.quantity <= 1}
                    onClick={() => setQuantity(item.id, item.quantity - 1)}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-neutral-300 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white hover:text-black active:scale-90 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <Minus size={13} strokeWidth={2} />
                  </button>

                  <input
                    aria-label="Quantity"
                    type="number"
                    min="1"
                    className="w-10 bg-transparent text-center font-mono text-xs text-white outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    value={item.quantity}
                    onChange={(e) =>
                      setQuantity(item.id, Number(e.target.value))
                    }
                  />

                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity(item.id, item.quantity + 1)}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-neutral-300 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white hover:text-black active:scale-90"
                  >
                    <Plus size={13} strokeWidth={2} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  title="Remove"
                  aria-label="Remove"
                  className="group/del relative flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white/15 bg-black text-neutral-400 transition-[border-color,color,box-shadow,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#D71921] hover:text-white hover:shadow-[0_8px_24px_rgba(215,25,33,0.4)] active:scale-90"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/del:scale-100"
                  />
                  <Trash2
                    size={15}
                    strokeWidth={1.9}
                    className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/del:scale-110"
                  />
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="group/summary w-full divide-y divide-dashed divide-white/20 overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A] text-white transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/35 lg:w-96 lg:shrink-0">
          <div className="p-6 sm:p-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
              Checkout
            </span>
            <h2 className="mt-4 text-2xl font-light leading-none tracking-[-0.02em] text-white">
              Order summary
            </h2>
          </div>

          <div className="flex items-baseline justify-between px-6 py-5 sm:px-7">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
              Total
            </span>
            <strong className="origin-right font-mono text-2xl font-medium tracking-[0.02em] text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/summary:scale-105">
              ${Number(total?.() ?? 0).toFixed(2)}
            </strong>
          </div>

          <div className="p-6 sm:p-7">
            <Link
              to="/checkout"
              className="group/checkout relative flex h-11 w-full items-center justify-between overflow-hidden rounded-full bg-white px-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-black transition-[color,box-shadow,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white hover:shadow-[0_10px_28px_rgba(215,25,33,0.45)] active:scale-95"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/checkout:scale-100"
              />
              <span className="relative z-10">Checkout</span>
              <ArrowRight
                size={15}
                strokeWidth={2}
                className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/checkout:translate-x-1"
              />
            </Link>
          </div>

          <p className="flex items-center justify-center gap-2 bg-black/50 px-6 py-4 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
            <ShieldCheck
              size={13}
              strokeWidth={1.9}
              className="text-[#D71921]"
            />
            Secure checkout &amp; protected orders
          </p>
        </aside>
      </div>
    </section>
  );
};

export default Cart;
