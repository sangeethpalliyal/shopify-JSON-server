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

const Cart = () => {
  const items = useCartStore((state) => state.items);
  const fetchCart = useCartStore((state) => state.fetchCart);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const total = useCartStore((state) => state.total);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  if (!items.length)
    return (
      <section className="min-h-[calc(100vh-4rem)] w-full bg-black text-white">
        <div className="w-full border-b border-dashed border-white/20">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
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
            className="mt-6 inline-flex h-11 items-center gap-2.5 rounded-full bg-white px-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-black transition-colors hover:bg-[#D71921] hover:text-white"
          >
            Browse products
            <ArrowRight size={14} strokeWidth={2} />
          </Link>
        </div>
      </section>
    );

  return (
    <section className="min-h-[calc(100vh-4rem)] w-full bg-black text-white">
      <div className="w-full border-b border-dashed border-white/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
              <ShoppingBag size={11} strokeWidth={1.8} />
              Your Bag
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <h1 className="text-4xl font-light leading-none tracking-[-0.03em] text-white sm:text-5xl">
                Shopping cart
              </h1>
              <span className="rounded-full border border-dashed border-white/20 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                {items.length} {items.length === 1 ? "item" : "items"}
              </span>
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

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-start">
        <div className="w-full flex-1 divide-y divide-dashed divide-white/20 overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A]">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center gap-4 p-5 sm:gap-6 sm:p-6"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-24 w-24 shrink-0 rounded-2xl border border-white/15 bg-black object-cover grayscale contrast-110"
              />

              <div className="min-w-44 flex-1">
                <h3 className="text-sm font-normal leading-snug tracking-[0.01em] text-white">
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
                <div className="inline-flex items-center rounded-full border border-white/15 bg-black p-1">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={item.quantity <= 1}
                    onClick={() => setQuantity(item.id, item.quantity - 1)}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-neutral-300 transition-colors hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-35"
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
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-neutral-300 transition-colors hover:bg-white hover:text-black"
                  >
                    <Plus size={13} strokeWidth={2} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  title="Remove"
                  aria-label="Remove"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black text-neutral-400 transition-colors hover:border-[#D71921] hover:bg-[#D71921] hover:text-white"
                >
                  <Trash2 size={15} strokeWidth={1.9} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="w-full divide-y divide-dashed divide-white/20 overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A] text-white lg:w-96 lg:shrink-0">
          <div className="p-6 sm:p-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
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
            <strong className="font-mono text-2xl font-medium tracking-[0.02em] text-white">
              ${Number(total?.() ?? 0).toFixed(2)}
            </strong>
          </div>

          <div className="p-6 sm:p-7">
            <Link
              to="/checkout"
              className="flex h-11 w-full items-center justify-between rounded-full bg-white px-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-black transition-colors hover:bg-[#D71921] hover:text-white"
            >
              <span>Checkout</span>
              <ArrowRight size={15} strokeWidth={2} />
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
