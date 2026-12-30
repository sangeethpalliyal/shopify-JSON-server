import React, { useEffect, useState } from "react";
import { useAuthStore } from "../../store/useAuthStore";
import { useCartStore } from "../../store/useCartStore";
import { useOrderStore } from "../../store/useOrderStore";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  CreditCard,
  ShieldCheck,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

const Checkout = () => {
  const user = useAuthStore((state) => state.user);
  const items = useCartStore((state) => state.items);
  const fetchCart = useCartStore((state) => state.fetchCart);
  const total = useCartStore((state) => state.total);
  const clearCart = useCartStore((state) => state.clearCart);
  const placeOrder = useOrderStore((state) => state.placeOrder);

  const navigate = useNavigate();
  const [address, setAddress] = useState(user?.address || "");
  const [payment, setPayment] = useState("Cash on delivery");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

    const submit = async (e) => {
    e.preventDefault();
    if (!items.length) return setError("Your cart is empty.");
    setBusy(true);
    setError("");
    try {
      await placeOrder({
        userId: user.id,
        customerName: user.name,
        email: user.email,
        items,
        total: total(),
        address,
        payment,
        status: "Pending",
        createdAt: new Date().toISOString(),
      });
    } catch (err) {
      console.error("placeOrder failed:", err);
      setError("Could not place order. Is JSON Server running?");
      setBusy(false);
      return;
    }

    try {
      await clearCart();
    } catch (err) {
      console.error("clearCart failed:", err);
    } finally {
      setBusy(false);
    }

    navigate("/orders");
  };


  return (
    <section className="min-h-[calc(100vh-4rem)] w-full bg-[#0A0A0A] text-white">
      <div className="w-full border-b border-white/15">
        <div className="px-6 py-10 sm:px-8">
          <div className="inline-flex items-center gap-2 bg-[#C8F135] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#0A0A0A]">
            <ShoppingBag size={12} strokeWidth={2.5} />
            Final Step
          </div>
          <h1 className="mt-4 text-4xl font-black uppercase italic leading-none tracking-[-0.04em] text-white sm:text-5xl">
            Checkout
          </h1>
        </div>
      </div>

      <form
        onSubmit={submit}
        className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-10 sm:px-6 lg:flex-row lg:items-start lg:px-8"
      >
        <div className="w-full flex-1 divide-y divide-white/15 border border-white/15 bg-[#0F0F0F]">
          <div className="p-6 sm:p-7">
            <label className="block">
              <span className="mb-3 inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-neutral-300">
                <MapPin
                  size={14}
                  strokeWidth={2.2}
                  className="text-[#C8F135]"
                />
                Delivery address
              </span>
              <textarea
                required
                rows="3"
                placeholder="House / flat no., street, city, postal code"
                className="w-full border border-white/15 bg-[#0A0A0A] px-4 py-3.5 text-sm font-medium text-white placeholder:text-neutral-500 outline-none transition-colors focus:border-[#C8F135]"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </label>
          </div>

          <div className="p-6 sm:p-7">
            <label className="block">
              <span className="mb-3 inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-neutral-300">
                <CreditCard
                  size={14}
                  strokeWidth={2.2}
                  className="text-[#C8F135]"
                />
                Payment method
              </span>
              <select
                className="w-full border border-white/15 bg-[#0A0A0A] px-4 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white outline-none transition-colors focus:border-[#C8F135]"
                value={payment}
                onChange={(e) => setPayment(e.target.value)}
              >
                <option>Cash on delivery</option>
                <option>Demo online payment</option>
              </select>
            </label>
          </div>

          {error && (
            <div className="bg-red-950/50 px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-red-300 sm:px-7">
              {error}
            </div>
          )}
        </div>

        <aside className="w-full divide-y divide-white/15 border border-white/15 bg-[#0F0F0F] text-white lg:w-96 lg:shrink-0">
          <div className="p-6 sm:p-7">
            <span className="inline-block bg-[#C8F135] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#0A0A0A]">
              Summary
            </span>
            <h2 className="mt-4 text-2xl font-black uppercase italic leading-none tracking-[-0.04em] text-white">
              Order review
            </h2>
          </div>

          {items.length > 0 && (
            <ul className="max-h-52 divide-y divide-white/10 overflow-y-auto px-6 py-2 text-xs sm:px-7">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3 py-3 text-neutral-300"
                >
                  <span className="truncate font-bold uppercase tracking-[0.04em]">
                    {item.title}{" "}
                    <span className="text-neutral-500">× {item.quantity}</span>
                  </span>
                  <span className="shrink-0 font-black italic text-white">
                    ${(Number(item.price) * item.quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex items-baseline justify-between px-6 py-5 sm:px-7">
            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-neutral-400">
              Total
            </span>
            <strong className="text-3xl font-black italic tracking-[-0.04em] text-white">
              ${Number(total?.() ?? 0).toFixed(2)}
            </strong>
          </div>

          <button
            type="submit"
            disabled={busy}
            className="flex w-full cursor-pointer items-center justify-between bg-[#C8F135] px-6 py-5 text-xs font-black uppercase tracking-[0.2em] text-[#0A0A0A] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60 sm:px-7"
          >
            <span>{busy ? "Placing order..." : "Place order"}</span>
            {!busy && <ArrowRight size={16} strokeWidth={2.4} />}
          </button>

          <p className="flex items-center justify-center gap-2 bg-[#0A0A0A] px-6 py-4 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-400">
            <ShieldCheck size={14} strokeWidth={2.2} className="text-[#C8F135]" />
            Secure checkout &amp; protected orders
          </p>
        </aside>
      </form>
    </section>
  );
};

export default Checkout;
