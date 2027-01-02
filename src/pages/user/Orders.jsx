import React, { useEffect } from "react";
import { useAuthStore } from "../../store/useAuthStore";
import { useOrderStore } from "../../store/useOrderStore";
import EmptyState from "../../components/common/EmptyState";
import { Package, Calendar } from "lucide-react";
import usePageTitle from "../../hooks/usePageTitle";

const statusStyles = {
  Pending: {
    pill: "border-amber-400/45 bg-amber-400/10 text-amber-300",
    dot: "bg-amber-300 animate-pulse",
  },
  Processing: {
    pill: "border-sky-400/45 bg-sky-400/10 text-sky-300",
    dot: "bg-sky-300 animate-pulse",
  },
  Shipped: {
    pill: "border-violet-400/45 bg-violet-400/10 text-violet-300",
    dot: "bg-violet-300",
  },
  Delivered: {
    pill: "border-emerald-400/45 bg-emerald-400/10 text-emerald-300",
    dot: "bg-emerald-300",
  },
  Cancelled: {
    pill: "border-rose-500/45 bg-rose-500/10 text-rose-300 line-through",
    dot: "bg-rose-400",
  },
};

const defaultStatusStyle = {
  pill: "border-white/20 bg-white/[0.04] text-neutral-200",
  dot: "bg-[#D71921]",
};

const Orders = () => {
  const user = useAuthStore((state) => state.user);
  const orders = useOrderStore((state) => state.orders);
  const fetchOrders = useOrderStore((state) => state.fetchOrders);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const mine = orders
  .filter((o) => o.userId === user.id)
  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));


  usePageTitle(mine.length > 0 ? `My orders (${mine.length})` : "My orders")

  return (
    <section className="min-h-[calc(100vh-4rem)] w-full bg-black text-white">
      <div className="w-full border-b border-dashed border-white/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300 transition-colors duration-300 hover:border-white/35">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
              <Package size={11} strokeWidth={1.8} />
              Order History
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <h1 className="text-4xl font-light leading-none tracking-[-0.03em] text-white sm:text-5xl">
                My orders
              </h1>
              {mine.length > 0 && (
                <span className="rounded-full border border-dashed border-white/20 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 transition-colors duration-300 hover:border-white/35 hover:text-neutral-200">
                  {mine.length} {mine.length === 1 ? "order" : "orders"}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {!mine.length ? (
          <div className="rounded-3xl border border-dashed border-white/20 bg-[#0A0A0A] px-6 py-12 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/35">
            <EmptyState
              title="No orders yet"
              message="Your order history will show here."
            />
          </div>
        ) : (
          <div className="space-y-4">
            {mine.map((o) => {
              const currentStyle =
                statusStyles[o.status] || defaultStatusStyle;

              return (
                <article
                  key={o.id}
                  className="group/order flex flex-col gap-5 rounded-3xl border border-white/15 bg-[#0A0A0A] p-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-white/35 hover:shadow-[0_12px_32px_rgba(255,255,255,0.04)] sm:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="font-mono text-base font-medium tracking-[0.06em] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/order:tracking-[0.09em] sm:text-lg">
                          Order #{o.id}
                        </h2>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 ${currentStyle.pill}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${currentStyle.dot}`}
                          />
                          {o.status}
                        </span>
                      </div>
                      <p className="mt-2.5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400 transition-colors duration-300 group-hover/order:text-neutral-300">
                        <Calendar
                          size={12}
                          strokeWidth={1.9}
                          className="text-neutral-500 transition-colors duration-300 group-hover/order:text-[#D71921]"
                        />
                        {new Date(o.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                        Total
                      </p>
                      <p className="mt-1 font-mono text-2xl font-medium tracking-[0.02em] text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/order:scale-105 sm:origin-right">
                        ${Number(o.total).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 border-t border-dashed border-white/20 pt-4">
                    {o.items.map((i) => (
                      <p
                        key={i.id}
                        className="rounded-full border border-white/15 bg-black px-3.5 py-1.5 font-mono text-[11px] tracking-[0.04em] text-neutral-300 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-white/40 hover:text-white"
                      >
                        {i.title}{" "}
                        <span className="font-medium text-[#D71921]">
                          × {i.quantity}
                        </span>
                      </p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Orders;
