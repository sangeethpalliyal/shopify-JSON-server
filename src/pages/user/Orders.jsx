import React, { useEffect } from "react";
import { useAuthStore } from "../../store/useAuthStore";
import { useOrderStore } from "../../store/useOrderStore";
import EmptyState from "../../components/common/EmptyState";
import { Package, Calendar } from "lucide-react";

const Orders = () => {
  const user = useAuthStore((state) => state.user);
  const orders = useOrderStore((state) => state.orders);
  const fetchOrders = useOrderStore((state) => state.fetchOrders);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const mine = orders.filter((o) => o.userId === user.id);

  return (
    <section className="min-h-[calc(100vh-4rem)] w-full bg-black text-white">
      <div className="w-full border-b border-dashed border-white/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
              <Package size={11} strokeWidth={1.8} />
              Order History
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <h1 className="text-4xl font-light leading-none tracking-[-0.03em] text-white sm:text-5xl">
                My orders
              </h1>
              {mine.length > 0 && (
                <span className="rounded-full border border-dashed border-white/20 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                  {mine.length} {mine.length === 1 ? "order" : "orders"}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        {!mine.length ? (
          <div className="rounded-3xl border border-dashed border-white/20 bg-[#0A0A0A] px-6 py-12">
            <EmptyState
              title="No orders yet"
              message="Your order history will show here."
            />
          </div>
        ) : (
          <div className="space-y-4">
            {mine.map((o) => (
              <article
                key={o.id}
                className="flex flex-col gap-5 rounded-3xl border border-white/15 bg-[#0A0A0A] p-6 transition-colors hover:border-white/35 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-mono text-base font-medium tracking-[0.06em] text-white sm:text-lg">
                        Order #{o.id}
                      </h2>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-200">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
                        {o.status}
                      </span>
                    </div>
                    <p className="mt-2.5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400">
                      <Calendar
                        size={12}
                        strokeWidth={1.9}
                        className="text-neutral-500"
                      />
                      {new Date(o.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                      Total
                    </p>
                    <p className="mt-1 font-mono text-2xl font-medium tracking-[0.02em] text-white">
                      ${Number(o.total).toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 border-t border-dashed border-white/20 pt-4">
                  {o.items.map((i) => (
                    <p
                      key={i.id}
                      className="rounded-full border border-white/15 bg-black px-3.5 py-1.5 font-mono text-[11px] tracking-[0.04em] text-neutral-300"
                    >
                      {i.title}{" "}
                      <span className="font-medium text-[#D71921]">
                        × {i.quantity}
                      </span>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Orders;
