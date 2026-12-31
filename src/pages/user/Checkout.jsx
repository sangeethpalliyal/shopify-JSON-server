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
  ChevronDown,
  Check,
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
  const [paymentOpen, setPaymentOpen] = useState(false);

  const paymentOptions = ["Cash on delivery", "Demo online payment"];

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
    <section
      className="min-h-[calc(100vh-4rem)] w-full bg-black text-white"
      onClick={() => {
        if (paymentOpen) setPaymentOpen(false);
      }}
    >
      <div className="w-full border-b border-dashed border-white/20">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
            <ShoppingBag size={11} strokeWidth={1.8} />
            Final Step
          </div>
          <h1 className="mt-5 text-4xl font-light leading-none tracking-[-0.03em] text-white sm:text-5xl">
            Checkout
          </h1>
        </div>
      </div>

      <form
        onSubmit={submit}
        className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-start"
      >
        <div className="w-full flex-1 divide-y divide-dashed divide-white/20 rounded-3xl border border-white/15 bg-[#0A0A0A]">
          <div className="p-6 sm:p-7">
            <label className="block">
              <span className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                <MapPin
                  size={12}
                  strokeWidth={1.9}
                  className="text-[#D71921]"
                />
                Delivery address
              </span>
              <textarea
                required
                rows="3"
                placeholder="House / flat no., street, city, postal code"
                className="w-full rounded-2xl border border-white/15 bg-black px-4 py-3.5 font-mono text-xs text-white placeholder:text-neutral-500 outline-none transition-colors focus:border-white/50"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </label>
          </div>

          <div
            className="p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
              <CreditCard
                size={12}
                strokeWidth={1.9}
                className="text-[#D71921]"
              />
              Payment method
            </span>

            <div className="relative">
              <button
                type="button"
                onClick={() => setPaymentOpen((prev) => !prev)}
                className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-2xl border border-white/15 bg-black px-4 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-200 outline-none transition-colors hover:border-white/40"
              >
                <span className="truncate">{payment}</span>
                <ChevronDown
                  size={14}
                  strokeWidth={1.9}
                  className={`shrink-0 text-neutral-400 transition-transform duration-200 ${
                    paymentOpen ? "rotate-180 text-[#D71921]" : ""
                  }`}
                />
              </button>

              {paymentOpen && (
                <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-white/20 bg-[#0A0A0A]/95 p-1.5 shadow-2xl backdrop-blur-md">
                  {paymentOptions.map((option) => {
                    const selected = payment === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setPayment(option);
                          setPaymentOpen(false);
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                          selected
                            ? "bg-white text-black"
                            : "text-neutral-300 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <span className="truncate">{option}</span>
                        {selected && (
                          <Check
                            size={12}
                            strokeWidth={2.4}
                            className="shrink-0 text-[#D71921]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {error && (
            <div className="rounded-b-3xl bg-[#D71921]/10 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#ff6b70] sm:px-7">
              {error}
            </div>
          )}
        </div>

        <aside className="w-full divide-y divide-dashed divide-white/20 overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A] text-white lg:w-96 lg:shrink-0">
          <div className="p-6 sm:p-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
              Summary
            </span>
            <h2 className="mt-4 text-2xl font-light leading-none tracking-[-0.02em] text-white">
              Order review
            </h2>
          </div>

          {items.length > 0 && (
            <ul className="max-h-52 divide-y divide-dashed divide-white/15 overflow-y-auto px-6 py-2 font-mono text-xs sm:px-7">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3 py-3 text-neutral-300"
                >
                  <span className="truncate tracking-[0.04em]">
                    {item.title}{" "}
                    <span className="text-[#D71921]">× {item.quantity}</span>
                  </span>
                  <span className="shrink-0 font-medium text-white">
                    ${(Number(item.price) * item.quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex items-baseline justify-between px-6 py-5 sm:px-7">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
              Total
            </span>
            <strong className="font-mono text-2xl font-medium tracking-[0.02em] text-white">
              ${Number(total?.() ?? 0).toFixed(2)}
            </strong>
          </div>

          <div className="p-6 sm:p-7">
            <button
              type="submit"
              disabled={busy}
              className="flex h-11 w-full cursor-pointer items-center justify-between rounded-full bg-white px-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-black transition-colors hover:bg-[#D71921] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>{busy ? "Placing order..." : "Place order"}</span>
              {!busy && <ArrowRight size={15} strokeWidth={2} />}
            </button>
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
      </form>
    </section>
  );
};

export default Checkout;
