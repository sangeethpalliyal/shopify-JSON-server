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
    <section className="min-h-[calc(100vh-4rem)] w-full bg-[#0A0A0A] text-white">
      <div className="w-full border-b border-white/15">
        <div className="flex flex-col gap-4 px-6 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#C8F135] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#0A0A0A]">
              <Package size={12} strokeWidth={2.5} />
              Order History
            </div>

            <div className="mt-4 flex flex-wrap items-baseline gap-4">
              <h1 className="text-4xl font-black uppercase italic leading-none tracking-[-0.04em] text-white sm:text-5xl">
                My orders
              </h1>
              {mine.length > 0 && (
                <span className="border border-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C8F135]">
                  {mine.length} {mine.length === 1 ? "order" : "orders"}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!mine.length ? (
          <div className="py-12">
            <EmptyState
              title="No orders yet"
              message="Your order history will show here."
            />
          </div>
        ) : (
          <div className="divide-y divide-white/15 border border-white/15 bg-[#0F0F0F]">
            {mine.map((o) => (
              <article
                key={o.id}
                className="flex flex-col gap-5 p-5 transition-colors hover:bg-white/[0.02] sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-lg font-black uppercase italic tracking-[-0.02em] text-white">
                        Order #{o.id}
                      </h2>
                      <span className="border border-[#C8F135]/40 bg-[#C8F135]/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-[#C8F135]">
                        {o.status}
                      </span>
                    </div>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-400">
                      <Calendar
                        size={13}
                        strokeWidth={2.2}
                        className="text-[#C8F135]"
                      />
                      {new Date(o.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500">
                      Total
                    </p>
                    <p className="mt-1 text-2xl font-black italic tracking-[-0.03em] text-white">
                      ${Number(o.total).toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 border-t border-white/15 pt-4">
                  {o.items.map((i) => (
                    <p
                      key={i.id}
                      className="border border-white/15 bg-[#0A0A0A] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-neutral-300"
                    >
                      {i.title}{" "}
                      <span className="font-black text-[#C8F135]">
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
