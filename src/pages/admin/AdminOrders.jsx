import React, { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useOrderStore } from "../../store/useOrderStore";
import {
  ShieldCheck,
  ClipboardList,
  Trash2,
  Calendar,
  ChevronDown,
  Check,
  ArrowUpRight,
  Package,
} from "lucide-react";

const STATUS_OPTIONS = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const statusStyles = {
  Pending: {
    pill: "border-amber-400/45 bg-amber-400/10 text-amber-300",
    menuActive: "border border-amber-400/45 bg-amber-400/15 text-amber-300",
    menuIdle: "text-amber-300/80 hover:bg-amber-400/10 hover:text-amber-200",
    check: "text-amber-300",
  },
  Processing: {
    pill: "border-sky-400/45 bg-sky-400/10 text-sky-300",
    menuActive: "border border-sky-400/45 bg-sky-400/15 text-sky-300",
    menuIdle: "text-sky-300/80 hover:bg-sky-400/10 hover:text-sky-200",
    check: "text-sky-300",
  },
  Shipped: {
    pill: "border-violet-400/45 bg-violet-400/10 text-violet-300",
    menuActive: "border border-violet-400/45 bg-violet-400/15 text-violet-300",
    menuIdle: "text-violet-300/80 hover:bg-violet-400/10 hover:text-violet-200",
    check: "text-violet-300",
  },
  Delivered: {
    pill: "border-emerald-400/45 bg-emerald-400/10 text-emerald-300",
    menuActive:
      "border border-emerald-400/45 bg-emerald-400/15 text-emerald-300",
    menuIdle:
      "text-emerald-300/80 hover:bg-emerald-400/10 hover:text-emerald-200",
    check: "text-emerald-300",
  },
  Cancelled: {
    pill: "border-rose-500/45 bg-rose-500/10 text-rose-300 line-through",
    menuActive:
      "border border-rose-500/45 bg-rose-500/15 text-rose-300 line-through",
    menuIdle:
      "text-rose-300/80 line-through hover:bg-rose-500/10 hover:text-rose-200",
    check: "text-rose-300",
  },
};

const defaultStatusStyle = {
  pill: "border-white/20 bg-black text-neutral-200",
  menuActive: "border border-white/25 bg-white/10 text-white",
  menuIdle: "text-neutral-300 hover:bg-white/10 hover:text-white",
  check: "text-white",
};

const getOrderTime = (value) => {
  const time = new Date(value).getTime();
  return Number.isNaN(time) ? 0 : time;
};

const AdminOrders = () => {
  const orders = useOrderStore((state) => state.orders);
  const fetchOrders = useOrderStore((state) => state.fetchOrders);
  const updateStatus = useOrderStore((state) => state.updateStatus);
  const removeOrder = useOrderStore((state) => state.removeOrder);

  const [openStatusId, setOpenStatusId] = useState(null);
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const sortedOrders = [...orders].sort(
    (a, b) => getOrderTime(b.createdAt) - getOrderTime(a.createdAt)
  );
  const pendingCount = orders.filter((o) => o.status === "Pending").length;

  return (
    <section
      className="min-h-[calc(100vh-4rem)] w-full bg-black text-white"
      onClick={() => {
        if (openStatusId !== null) setOpenStatusId(null);
      }}
    >
      {/* Top Masthead */}
      <div className="w-full border-b border-dashed border-white/20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-10 sm:flex-row sm:items-end sm:px-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300 transition-colors duration-300 hover:border-white/35">
              <span
                className={`h-1.5 w-1.5 rounded-full bg-[#D71921] ${
                  pendingCount > 0 ? "animate-pulse motion-reduce:animate-none" : ""
                }`}
              />
              <ShieldCheck size={11} strokeWidth={1.8} />
              nStore // Fulfillment
            </div>
            <div className="mt-5 flex flex-wrap items-baseline gap-4">
              <h1 className="text-4xl font-light leading-none tracking-[-0.03em] text-white sm:text-5xl">
                Order management
              </h1>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400 tabular-nums">
                {orders.length} {orders.length === 1 ? "order" : "orders"}
                {pendingCount > 0 && (
                  <span className="ml-2 text-amber-300">
                    ({pendingCount} pending)
                  </span>
                )}
              </span>
            </div>
          </div>

          <Link
            to="/admin"
            className="group/back relative inline-flex h-10 w-fit items-center gap-2 overflow-hidden rounded-full border border-white/20 bg-white/[0.03] px-5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-200 transition-[color,border-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white hover:text-black active:scale-95 motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/back:scale-100 motion-reduce:transition-none"
            />
            <span className="relative z-10">Control sheet</span>
            <ArrowUpRight
              size={13}
              strokeWidth={2}
              className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/back:-translate-y-0.5 group-hover/back:translate-x-0.5"
            />
          </Link>
        </div>
      </div>

      {/* Dispatch Table */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
            Dispatch // {String(orders.length).padStart(2, "0")}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
            Select items pill to expand manifest
          </p>
        </div>

        <div className="rounded-3xl border border-white/15 bg-[#0A0A0A] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[840px] border-collapse text-left">
              <thead>
                <tr className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                  <th className="sticky top-0 z-20 border-b border-dashed border-white/20 bg-[#050505] py-4 pl-6 pr-4 font-normal first:rounded-tl-3xl">
                    Order // Manifest
                  </th>
                  <th className="sticky top-0 z-20 border-b border-l border-dashed border-b-white/20 border-l-white/10 bg-[#050505] px-5 py-4 font-normal">
                    Customer
                  </th>
                  <th className="sticky top-0 z-20 border-b border-l border-dashed border-b-white/20 border-l-white/10 bg-[#050505] px-5 py-4 font-normal">
                    Date
                  </th>
                  <th className="sticky top-0 z-20 border-b border-l border-dashed border-b-white/20 border-l-white/10 bg-[#050505] px-5 py-4 text-right font-normal">
                    Total
                  </th>
                  <th className="sticky top-0 z-20 border-b border-l border-dashed border-b-white/20 border-l-white/10 bg-[#050505] px-5 py-4 font-normal">
                    Status
                  </th>
                  <th className="sticky top-0 z-20 border-b border-l border-dashed border-b-white/20 border-l-white/10 bg-[#050505] py-4 pl-4 pr-6 text-right font-normal last:rounded-tr-3xl">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {sortedOrders.map((o, idx) => {
                  const isStatusOpen = openStatusId === o.id;
                  const isExpanded = expandedOrderId === o.id;
                  const items = o.items || [];
                  const currentStyle =
                    statusStyles[o.status] || defaultStatusStyle;
                  const openUpward =
                    sortedOrders.length >= 3 && idx >= sortedOrders.length - 2;

                  return (
                    <Fragment key={o.id}>
                      <tr
                        className={`group/row border-t border-dashed border-white/15 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] first:border-t-0 hover:bg-white/[0.03] ${
                          isExpanded ? "bg-white/[0.025]" : ""
                        }`}
                      >
                        <td className="py-4 pl-6 pr-4 align-middle">
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-xs text-white tabular-nums">
                              #{o.id}
                            </span>
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              onClick={() =>
                                setExpandedOrderId(isExpanded ? null : o.id)
                              }
                              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] tabular-nums transition-colors duration-300 ${
                                isExpanded
                                  ? "border-white bg-white text-black"
                                  : "border-white/15 bg-black text-neutral-300 hover:border-white/40 hover:text-white"
                              }`}
                            >
                              <Package
                                size={11}
                                strokeWidth={1.9}
                                className={
                                  isExpanded
                                    ? "text-[#D71921]"
                                    : "text-neutral-400"
                                }
                              />
                              {items.length}{" "}
                              {items.length === 1 ? "item" : "items"}
                              <ChevronDown
                                size={11}
                                strokeWidth={2}
                                className={`transition-transform duration-300 ${
                                  isExpanded ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                          </div>
                        </td>

                        <td className="border-l border-dashed border-white/10 px-5 py-4 align-middle">
                          <p className="text-sm font-normal leading-tight text-white">
                            {o.customerName}
                          </p>
                          <p className="mt-1 truncate font-mono text-[11px] text-neutral-400">
                            {o.email}
                          </p>
                        </td>

                        <td className="border-l border-dashed border-white/10 px-5 py-4 align-middle">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-neutral-300 tabular-nums">
                            <Calendar
                              size={12}
                              strokeWidth={1.8}
                              className="text-[#D71921]"
                            />
                            {new Date(o.createdAt).toLocaleDateString()}
                          </span>
                        </td>

                        <td className="border-l border-dashed border-white/10 px-5 py-4 text-right align-middle font-mono text-xs font-medium text-white tabular-nums">
                          ${Number(o.total).toFixed(2)}
                        </td>

                        <td
                          className="border-l border-dashed border-white/10 px-5 py-4 align-middle"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="relative inline-block w-40">
                            <button
                              type="button"
                              aria-expanded={isStatusOpen}
                              onClick={() =>
                                setOpenStatusId(isStatusOpen ? null : o.id)
                              }
                              className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] outline-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${currentStyle.pill}`}
                            >
                              <span className="truncate">{o.status}</span>
                              <ChevronDown
                                size={12}
                                strokeWidth={2}
                                className={`shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                  isStatusOpen ? "rotate-180" : ""
                                }`}
                              />
                            </button>

                            <div
                              aria-hidden={!isStatusOpen}
                              className={`absolute left-0 z-30 w-44 rounded-2xl border border-white/20 bg-[#0A0A0A]/95 p-1.5 shadow-2xl backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                openUpward
                                  ? "bottom-full mb-2 origin-bottom"
                                  : "top-full mt-2 origin-top"
                              } ${
                                isStatusOpen
                                  ? "translate-y-0 scale-100 opacity-100"
                                  : openUpward
                                    ? "pointer-events-none translate-y-2 scale-95 opacity-0"
                                    : "pointer-events-none -translate-y-2 scale-95 opacity-0"
                              }`}
                            >
                              {STATUS_OPTIONS.map((option) => {
                                const selected = o.status === option;
                                const optionStyle =
                                  statusStyles[option] || defaultStatusStyle;
                                return (
                                  <button
                                    key={option}
                                    type="button"
                                    tabIndex={isStatusOpen ? 0 : -1}
                                    onClick={() => {
                                      updateStatus(o.id, option);
                                      setOpenStatusId(null);
                                    }}
                                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                      selected
                                        ? optionStyle.menuActive
                                        : `border border-transparent hover:translate-x-0.5 ${optionStyle.menuIdle}`
                                    }`}
                                  >
                                    <span>{option}</span>
                                    {selected && (
                                      <Check
                                        size={12}
                                        strokeWidth={2.4}
                                        className={`shrink-0 ${optionStyle.check}`}
                                      />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </td>

                        <td className="border-l border-dashed border-white/10 py-4 pl-4 pr-6 text-right align-middle">
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm("Delete order?")) removeOrder(o.id);
                            }}
                            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.03] px-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-300 transition-colors duration-300 hover:border-[#D71921] hover:bg-[#D71921] hover:text-white"
                          >
                            <Trash2 size={12} strokeWidth={1.8} />
                            Delete
                          </button>
                        </td>
                      </tr>

                      {/* Full-Width Line-Item Manifest Drawer */}
                      <tr className="bg-black/60">
                        <td
                          colSpan={6}
                          className={`p-0 ${
                            isExpanded
                              ? "border-t border-dashed border-t-white/15"
                              : ""
                          }`}
                        >
                          <div
                            aria-hidden={!isExpanded}
                            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isExpanded
                                ? "grid-rows-[1fr] opacity-100"
                                : "grid-rows-[0fr] opacity-0"
                            }`}
                          >
                            <div className="overflow-hidden">
                              <div className="px-6 py-4">
                                <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                                  <span>Manifest // #{o.id}</span>
                                  <span>
                                    {items.length}{" "}
                                    {items.length === 1
                                      ? "line item"
                                      : "line items"}
                                  </span>
                                </div>

                                <ul className="divide-y divide-dashed divide-white/10 border-y border-dashed border-white/15 font-mono text-xs">
                                  {items.map((i) => {
                                    const unit = Number(i.price ?? 0);
                                    const qty = Number(i.quantity ?? 0);
                                    return (
                                      <li
                                        key={i.id}
                                        className="flex items-center justify-between gap-4 py-2.5 text-neutral-300"
                                      >
                                        <span className="min-w-0 truncate text-white">
                                          {i.title}
                                        </span>
                                        <div className="flex shrink-0 items-center gap-6 tabular-nums">
                                          <span className="text-[#ff6b70]">
                                            × {qty}
                                          </span>
                                          {i.price !== undefined && (
                                            <span className="w-20 text-right text-neutral-200">
                                              ${(unit * qty).toFixed(2)}
                                            </span>
                                          )}
                                        </div>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>

          {!orders.length && (
            <div className="px-6 py-14 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-400">
              <ClipboardList
                size={20}
                strokeWidth={1.6}
                className="mx-auto mb-2.5 text-neutral-500"
              />
              No orders found.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdminOrders;
