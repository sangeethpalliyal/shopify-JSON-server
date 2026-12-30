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
      <section className="min-h-[calc(100vh-4rem)] w-full bg-[#0A0A0A] text-white">
        <div className="w-full border-b border-white/15">
          <div className="px-6 py-10 sm:px-8">
            <div className="inline-flex items-center gap-2 bg-[#C8F135] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#0A0A0A]">
              <ShoppingBag size={12} strokeWidth={2.5} />
              Your Bag
            </div>
            <h1 className="mt-4 text-4xl font-black uppercase italic leading-none tracking-[-0.04em] text-white sm:text-5xl">
              Shopping cart
            </h1>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-12 sm:px-6 lg:px-8">
          <EmptyState
            title="Your cart is empty"
            message="Browse products and add something you like."
          />
          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 bg-[#C8F135] px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.18em] text-[#0A0A0A] transition-colors hover:bg-white"
          >
            Browse products
            <ArrowRight size={14} strokeWidth={2.4} />
          </Link>
        </div>
      </section>
    );

  return (
    <section className="min-h-[calc(100vh-4rem)] w-full bg-[#0A0A0A] text-white">
      <div className="w-full border-b border-white/15">
        <div className="flex flex-col gap-5 px-6 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#C8F135] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#0A0A0A]">
              <ShoppingBag size={12} strokeWidth={2.5} />
              Your Bag
            </div>

            <div className="mt-4 flex flex-wrap items-baseline gap-4">
              <h1 className="text-4xl font-black uppercase italic leading-none tracking-[-0.04em] text-white sm:text-5xl">
                Shopping cart
              </h1>
              <span className="border border-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C8F135]">
                {items.length} {items.length === 1 ? "item" : "items"}
              </span>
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

      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:items-start lg:px-8">
        <div className="w-full flex-1 divide-y divide-white/15 border border-white/15 bg-[#0F0F0F]">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center gap-4 p-5 sm:gap-6 sm:p-6"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-24 w-24 shrink-0 border border-white/15 bg-[#161616] object-cover"
              />

              <div className="min-w-44 flex-1">
                <h3 className="text-sm font-extrabold uppercase leading-snug tracking-[0.04em] text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-400">
                  ${Number(item.price).toFixed(2)} each
                </p>
                <p className="mt-2 text-lg font-black italic tracking-[-0.03em] text-[#C8F135]">
                  ${(Number(item.price) * item.quantity).toFixed(2)}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="inline-flex items-stretch border border-white/15 bg-[#0A0A0A]">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={item.quantity <= 1}
                    onClick={() => setQuantity(item.id, item.quantity - 1)}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center border-r border-white/15 text-neutral-300 transition-colors hover:bg-[#C8F135] hover:text-[#0A0A0A] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <Minus size={14} strokeWidth={2.4} />
                  </button>

                  <input
                    aria-label="Quantity"
                    type="number"
                    min="1"
                    className="w-12 bg-transparent text-center text-sm font-black text-white outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                    value={item.quantity}
                    onChange={(e) =>
                      setQuantity(item.id, Number(e.target.value))
                    }
                  />

                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity(item.id, item.quantity + 1)}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center border-l border-white/15 text-neutral-300 transition-colors hover:bg-[#C8F135] hover:text-[#0A0A0A]"
                  >
                    <Plus size={14} strokeWidth={2.4} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  title="Remove"
                  aria-label="Remove"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/15 bg-[#0A0A0A] text-neutral-400 transition-colors hover:border-red-500 hover:bg-red-600 hover:text-white"
                >
                  <Trash2 size={16} strokeWidth={2.2} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="w-full divide-y divide-white/15 border border-white/15 bg-[#0F0F0F] text-white lg:w-96 lg:shrink-0">
          <div className="p-6 sm:p-7">
            <span className="inline-block bg-[#C8F135] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#0A0A0A]">
              Checkout
            </span>
            <h2 className="mt-4 text-2xl font-black uppercase italic leading-none tracking-[-0.04em] text-white">
              Order summary
            </h2>
          </div>

          <div className="flex items-baseline justify-between px-6 py-5 sm:px-7">
            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-neutral-400">
              Total
            </span>
            <strong className="text-3xl font-black italic tracking-[-0.04em] text-white">
              ${Number(total?.() ?? 0).toFixed(2)}
            </strong>
          </div>

          <Link
            to="/checkout"
            className="flex w-full items-center justify-between bg-[#C8F135] px-6 py-5 text-xs font-black uppercase tracking-[0.2em] text-[#0A0A0A] transition-colors hover:bg-white sm:px-7"
          >
            <span>Checkout</span>
            <ArrowRight size={16} strokeWidth={2.4} />
          </Link>

          <p className="flex items-center justify-center gap-2 bg-[#0A0A0A] px-6 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">
            <ShieldCheck size={14} strokeWidth={2.2} className="text-[#C8F135]" />
            Secure checkout &amp; protected orders
          </p>
        </aside>
      </div>
    </section>
  );
};

export default Cart;
