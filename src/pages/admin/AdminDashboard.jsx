import React, { useEffect, useState } from "react";
import { useProductStore } from "../../store/useProductStore";
import { useOrderStore } from "../../store/useOrderStore";
import { api } from "../../services/api";
import { Link } from "react-router-dom";
import {
  Package,
  ShoppingBag,
  Users,
  DollarSign,
  ArrowUpRight,
  Tags,
  ClipboardList,
  ShieldCheck,
} from "lucide-react";

const getOrderTime = (value) => {
  const time = new Date(value).getTime();
  return Number.isNaN(time) ? 0 : time;
};

const AdminDashboard = () => {
  const products = useProductStore((state) => state.products);
  const fetchProducts = useProductStore((state) => state.fetchProducts);
  const orders = useOrderStore((state) => state.orders);
  const fetchOrders = useOrderStore((state) => state.fetchOrders);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchProducts();
    fetchOrders();
    api.users().then(setUsers).catch(() => {});
  }, [fetchProducts, fetchOrders]);

  const pendingCount = orders.filter((o) => o.status === "Pending").length;
  const cancelledCount = orders.filter((o) => o.status === "Cancelled").length;
  const activeOrders = orders.filter((o) => o.status !== "Cancelled");
  const revenue = activeOrders.reduce((s, o) => s + Number(o.total), 0);
  const latestOrders = [...orders]
    .sort((a, b) => getOrderTime(b.createdAt) - getOrderTime(a.createdAt))
    .slice(0, 5);

  const ledger = [
    {
      code: "SYS // 01",
      title: "Products",
      summary: "Manage SKUs, pricing, and stock entries",
      metric: `${products.length} items`,
      link: "/admin/products",
      icon: Package,
    },
    {
      code: "SYS // 02",
      title: "Orders",
      summary: "Inspect customer orders and update status",
      metric: `${pendingCount} pending`,
      link: "/admin/orders",
      icon: ClipboardList,
    },
    {
      code: "SYS // 03",
      title: "Categories",
      summary: "Add or remove hardware catalog groups",
      metric: "Taxonomy",
      link: "/admin/categories",
      icon: Tags,
    },
    {
      code: "SYS // 04",
      title: "Users",
      summary: "View registered customer and admin accounts",
      metric: `${users.length} accounts`,
      link: "/admin/users",
      icon: Users,
    },
  ];

  return (
    <section className="min-h-[calc(100vh-4rem)] w-full bg-black text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
        {/* Top Masthead */}
        <div className="flex flex-col justify-between gap-6 border-b border-dashed border-white/20 pb-8 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
              <ShieldCheck size={11} strokeWidth={1.8} />
              nStore // Admin
            </span>
            <h1 className="mt-5 text-4xl font-light leading-none tracking-[-0.03em] text-white sm:text-5xl">
              Control sheet
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/admin/orders"
              className="group/ord relative inline-flex h-10 items-center gap-2 overflow-hidden rounded-full border border-white/20 bg-white/[0.03] px-5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-200 transition-[color,border-color,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white hover:text-black active:scale-95"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-white transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/ord:scale-100"
              />
              <ShoppingBag size={13} strokeWidth={1.8} className="relative z-10" />
              <span className="relative z-10">Orders ({orders.length})</span>
            </Link>

            <Link
              to="/admin/products"
              className="group/prod relative inline-flex h-10 items-center gap-2 overflow-hidden rounded-full bg-white px-5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-black transition-[color,box-shadow,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white hover:shadow-[0_10px_28px_rgba(215,25,33,0.45)] active:scale-95"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/prod:scale-100"
              />
              <span className="relative z-10">Manage products</span>
              <ArrowUpRight
                size={13}
                strokeWidth={2}
                className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/prod:-translate-y-0.5 group-hover/prod:translate-x-0.5"
              />
            </Link>
          </div>
        </div>

        {/* Single Horizontal Readout Bar */}
        <dl className="grid grid-cols-2 divide-y divide-dashed divide-white/20 border-b border-dashed border-white/20 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="group/read py-6 sm:pr-6">
            <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
              <DollarSign
                size={11}
                strokeWidth={2}
                className="text-[#D71921]"
              />
              Revenue
            </dt>
            <dd className="mt-2 origin-left font-mono text-2xl font-light text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/read:scale-[1.03] sm:text-3xl">
              ${revenue.toFixed(2)}
            </dd>
          </div>

          <div className="group/read py-6 pl-6 sm:px-6">
            <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
              Products
            </dt>
            <dd className="mt-2 origin-left font-mono text-2xl font-light text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/read:scale-[1.03] sm:text-3xl">
              {products.length}
            </dd>
          </div>

          <div className="group/read py-6 sm:px-6">
            <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
              Orders
            </dt>
            <dd className="mt-2 origin-left font-mono text-2xl font-light text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/read:scale-[1.03] sm:text-3xl">
              {orders.length}
              {cancelledCount > 0 && (
                <span className="ml-2 text-xs text-neutral-500">
                  ({cancelledCount} cancelled)
                </span>
              )}
            </dd>
          </div>

          <div className="group/read py-6 pl-6 sm:pl-6">
            <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
              Accounts
            </dt>
            <dd className="mt-2 origin-left font-mono text-2xl font-light text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/read:scale-[1.03] sm:text-3xl">
              {users.length}
            </dd>
          </div>
        </dl>

        {/* Two-Column Directory + Dispatch Queue */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
              Modules // 04
            </p>
            <div className="divide-y divide-dashed divide-white/20 border-y border-dashed border-white/20">
              {ledger.map((row) => {
                const Icon = row.icon;
                return (
                  <Link
                    key={row.code}
                    to={row.link}
                    className="group/item flex items-center justify-between gap-4 py-5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.02] sm:px-3"
                  >
                    <div className="flex items-center gap-4">
                      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-[#0A0A0A] text-white transition-[border-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:border-[#D71921] group-hover/item:shadow-[0_6px_20px_rgba(215,25,33,0.35)]">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:scale-100"
                        />
                        <Icon
                          size={15}
                          strokeWidth={1.75}
                          className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:scale-110"
                        />
                      </span>
                      <div className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:translate-x-1">
                        <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-neutral-500">
                          {row.code}
                        </p>
                        <h2 className="text-base font-light text-white">
                          {row.title}
                        </h2>
                        <p className="font-mono text-[11px] text-neutral-400">
                          {row.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400 sm:inline">
                        {row.metric}
                      </span>
                      <ArrowUpRight
                        size={15}
                        strokeWidth={1.9}
                        className="text-neutral-500 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-[#D71921]"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
                Latest orders
              </p>
              <Link
                to="/admin/orders"
                className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 transition-colors duration-300 hover:text-white"
              >
                All →
              </Link>
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A]">
              {latestOrders.length === 0 ? (
                <p className="px-6 py-10 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
                  No orders yet.
                </p>
              ) : (
                <div className="divide-y divide-dashed divide-white/15">
                  {latestOrders.map((order) => (
                    <Link
                      key={order.id}
                      to="/admin/orders"
                      className="group/ordrow flex items-center justify-between gap-3 px-5 py-4 font-mono text-xs transition-colors duration-300 hover:bg-white/[0.03]"
                    >
                      <div className="min-w-0">
                        <p className="text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/ordrow:translate-x-0.5">
                          #{order.id}
                        </p>
                        <p className="mt-0.5 truncate text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                          {order.status}
                        </p>
                      </div>
                      <span className="shrink-0 text-neutral-200 transition-colors duration-300 group-hover/ordrow:text-white">
                        ${Number(order.total).toFixed(2)}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
