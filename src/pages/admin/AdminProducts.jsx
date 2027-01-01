import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useProductStore } from "../../store/useProductStore";
import {
  Package,
  Plus,
  Pencil,
  Trash2,
  X,
  Image as ImageIcon,
  ShieldCheck,
  ArrowUpRight,
  ChevronDown,
  Check,
  Tag,
  DollarSign,
  FileText,
} from "lucide-react";

const FALLBACK_IMAGE = "https://placehold.co";

const empty = {
  title: "",
  description: "",
  price: "",
  category: "Phones",
  image: "",
};

const inputClass =
  "w-full rounded-2xl border border-white/15 bg-black px-4 py-3.5 font-mono text-xs text-white placeholder:text-neutral-500 outline-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30 focus:border-white/60 focus:shadow-[0_0_0_3px_rgba(215,25,33,0.18)]";

const labelClass =
  "mb-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400 transition-colors duration-300 group-focus-within/field:text-white";

const handleImageError = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = FALLBACK_IMAGE;
};

const AdminProducts = () => {
  const products = useProductStore((state) => state.products);
  const categories = useProductStore((state) => state.categories);
  const fetchProducts = useProductStore((state) => state.fetchProducts);
  const saveProduct = useProductStore((state) => state.saveProduct);
  const removeProduct = useProductStore((state) => state.removeProduct);

  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const edit = (p) => {
    setForm({ ...p, price: String(p.price) });
    setCategoryOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await saveProduct({
        ...form,
        price: Number(form.price),
        image: form.image || FALLBACK_IMAGE,
      });
      setForm(empty);
    } catch {
      setError("Could not save product. Is JSON Server running?");
    } finally {
      setBusy(false);
    }
  };

  const previewImage = form.image || FALLBACK_IMAGE;

  return (
    <section
      className="min-h-[calc(100vh-4rem)] w-full bg-black text-white"
      onClick={() => {
        if (categoryOpen) setCategoryOpen(false);
      }}
    >
      {/* Top Masthead */}
      <div className="w-full border-b border-dashed border-white/20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-10 sm:flex-row sm:items-end sm:px-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300 transition-colors duration-300 hover:border-white/35">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921] motion-reduce:animate-none" />
              <ShieldCheck size={11} strokeWidth={1.8} />
              nStore // Catalog
            </div>
            <div className="mt-5 flex flex-wrap items-baseline gap-4">
              <h1 className="text-4xl font-light leading-none tracking-[-0.03em] text-white sm:text-5xl">
                Product management
              </h1>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400 tabular-nums">
                {products.length} {products.length === 1 ? "item" : "items"}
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

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6">
        {/* Form + Live Preview Split (Checkout Shell Grammar) */}
        <form
          onSubmit={submit}
          className="flex flex-col gap-6 lg:flex-row lg:items-start"
        >
          <div className="w-full flex-1 divide-y divide-dashed divide-white/20 rounded-3xl border border-white/15 bg-[#0A0A0A] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-3xl p-6 sm:p-7">
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black text-white">
                  {form.id ? (
                    <Pencil size={15} strokeWidth={1.75} />
                  ) : (
                    <Plus size={16} strokeWidth={1.75} />
                  )}
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                    SYS // 01
                  </p>
                  <h2 className="text-xl font-light leading-tight tracking-[-0.02em] text-white">
                    {form.id ? "Edit product" : "Add product"}
                  </h2>
                </div>
              </div>

              {form.id && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-300 tabular-nums">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921] motion-reduce:animate-none" />
                  Editing #{form.id}
                </span>
              )}
            </div>

            <div className="group/field grid grid-cols-1 gap-5 p-6 transition-colors duration-300 focus-within:bg-white/[0.02] sm:grid-cols-2 sm:p-7">
              <label className="block">
                <span className={labelClass}>
                  <Package
                    size={12}
                    strokeWidth={1.9}
                    className="text-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within/field:scale-110"
                  />
                  Title
                </span>
                <input
                  required
                  placeholder="Product title"
                  className={inputClass}
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </label>

              <label className="block">
                <span className={labelClass}>
                  <DollarSign
                    size={12}
                    strokeWidth={1.9}
                    className="text-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within/field:scale-110"
                  />
                  Price ($)
                </span>
                <input
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  className={`${inputClass} tabular-nums`}
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </label>
            </div>

            <div
              className="group/field grid grid-cols-1 gap-5 p-6 transition-colors duration-300 focus-within:bg-white/[0.02] sm:grid-cols-2 sm:p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <span className={labelClass}>
                  <Tag
                    size={12}
                    strokeWidth={1.9}
                    className="text-[#D71921]"
                  />
                  Category
                </span>

                <div className="relative">
                  <button
                    type="button"
                    aria-expanded={categoryOpen}
                    onClick={() => setCategoryOpen((prev) => !prev)}
                    className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-2xl border border-white/15 bg-black px-4 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-200 outline-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/40"
                  >
                    <span className="truncate">
                      {form.category || "Select category"}
                    </span>
                    <ChevronDown
                      size={14}
                      strokeWidth={1.9}
                      className={`shrink-0 text-neutral-400 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        categoryOpen ? "rotate-180 text-[#D71921]" : ""
                      }`}
                    />
                  </button>

                  <div
                    aria-hidden={!categoryOpen}
                    className={`absolute left-0 right-0 top-full z-30 mt-2 max-h-56 origin-top overflow-y-auto rounded-2xl border border-white/20 bg-[#0A0A0A]/95 p-1.5 shadow-2xl backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      categoryOpen
                        ? "translate-y-0 scale-100 opacity-100"
                        : "pointer-events-none -translate-y-2 scale-95 opacity-0"
                    }`}
                  >
                    {categories.map((c) => {
                      const selected = form.category === c.name;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          tabIndex={categoryOpen ? 0 : -1}
                          onClick={() => {
                            setForm({ ...form, category: c.name });
                            setCategoryOpen(false);
                          }}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            selected
                              ? "bg-white text-black"
                              : "text-neutral-300 hover:translate-x-0.5 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          <span className="truncate">{c.name}</span>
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
                </div>
              </div>

              <label className="block">
                <span className={labelClass}>
                  <ImageIcon
                    size={12}
                    strokeWidth={1.9}
                    className="text-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within/field:scale-110"
                  />
                  Image URL
                </span>
                <input
                  placeholder="https://..."
                  className={inputClass}
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                />
              </label>
            </div>

            <div className="group/field p-6 transition-colors duration-300 focus-within:bg-white/[0.02] sm:p-7">
              <label className="block">
                <span className={labelClass}>
                  <FileText
                    size={12}
                    strokeWidth={1.9}
                    className="text-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within/field:scale-110"
                  />
                  Description
                </span>
                <textarea
                  required
                  rows="3"
                  placeholder="Hardware specifications, finish, and box contents"
                  className={inputClass}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
              </label>
            </div>

            <div
              aria-hidden={!error}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                error
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div
                  role="alert"
                  className="rounded-b-3xl bg-[#D71921]/10 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#ff6b70] sm:px-7"
                >
                  {error}
                </div>
              </div>
            </div>
          </div>

          {/* Right Rail: Live Preview + Submit (Checkout Aside Pattern) */}
          <aside className="group/preview w-full divide-y divide-dashed divide-white/20 overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A] text-white transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/35 lg:w-96 lg:shrink-0">
            <div className="flex items-center justify-between gap-2 p-6 sm:p-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921] motion-reduce:animate-none" />
                Live preview
              </span>
              <span className="truncate font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                {form.category || "Category"}
              </span>
            </div>

            <div className="p-6 sm:p-7">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-black">
                <img
                  src={previewImage}
                  alt={form.title || "Product preview"}
                  className="h-44 w-full object-cover"
                  onError={handleImageError}
                />
              </div>
            </div>

            <div className="flex items-baseline justify-between gap-3 px-6 py-5 sm:px-7">
              <span className="truncate text-sm font-normal text-white">
                {form.title || "Untitled product"}
              </span>
              <strong className="shrink-0 origin-right font-mono text-2xl font-medium tracking-[0.02em] text-white tabular-nums transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/preview:scale-105 motion-reduce:transition-none">
                ${Number(form.price || 0).toFixed(2)}
              </strong>
            </div>

            <div className="space-y-3 p-6 sm:p-7">
              <button
                type="submit"
                disabled={busy}
                className="group/save relative flex h-11 w-full cursor-pointer items-center justify-between overflow-hidden rounded-full bg-white px-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-black transition-[color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white hover:shadow-[0_10px_28px_rgba(215,25,33,0.45)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/save:scale-100 group-disabled/save:scale-0 motion-reduce:transition-none"
                />
                <span className="relative z-10">
                  {busy
                    ? "Saving..."
                    : form.id
                      ? "Update product"
                      : "Add product"}
                </span>
                {!busy &&
                  (form.id ? (
                    <Pencil
                      size={14}
                      strokeWidth={2}
                      className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/save:translate-x-0.5"
                    />
                  ) : (
                    <Plus
                      size={15}
                      strokeWidth={2}
                      className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/save:rotate-90"
                    />
                  ))}
              </button>

              {form.id && (
                <button
                  type="button"
                  onClick={() => setForm(empty)}
                  className="flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/20 bg-transparent px-5 font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-300 transition-colors duration-300 hover:border-white hover:text-white active:scale-95"
                >
                  <X size={13} strokeWidth={2} />
                  Cancel edit
                </button>
              )}
            </div>

            <p className="flex items-center justify-center gap-2 bg-black/50 px-6 py-4 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
              <ImageIcon
                size={12}
                strokeWidth={1.9}
                className="text-[#D71921]"
              />
              Instant catalog preview
            </p>
          </aside>
        </form>

        {/* Catalog Ledger */}
        <div>
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
            Catalog // {String(products.length).padStart(2, "0")}
          </p>

          <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead className="border-b border-dashed border-white/20 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                  <tr>
                    <th className="px-6 py-4 font-normal">Product</th>
                    <th className="px-6 py-4 font-normal">Category</th>
                    <th className="px-6 py-4 font-normal">Price</th>
                    <th className="px-6 py-4 text-right font-normal">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dashed divide-white/15">
                  {products.map((p) => (
                    <tr
                      key={p.id}
                      className="group/row transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.03]"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={p.image || FALLBACK_IMAGE}
                            alt={p.title}
                            className="h-11 w-14 shrink-0 rounded-xl border border-white/15 bg-black object-cover"
                            onError={handleImageError}
                          />
                          <span className="text-sm font-normal text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/row:translate-x-1 motion-reduce:transition-none">
                            {p.title}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-300">
                          {p.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-mono text-xs text-neutral-200 tabular-nums transition-colors duration-300 group-hover/row:text-white">
                        ${Number(p.price).toFixed(2)}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => edit(p)}
                            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.03] px-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-200 transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
                          >
                            <Pencil size={12} strokeWidth={1.8} />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm("Delete this product?"))
                                removeProduct(p.id);
                            }}
                            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.03] px-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-300 transition-colors duration-300 hover:border-[#D71921] hover:bg-[#D71921] hover:text-white"
                          >
                            <Trash2 size={12} strokeWidth={1.8} />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {!products.length && (
                    <tr>
                      <td
                        colSpan="4"
                        className="px-6 py-12 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-400"
                      >
                        <Package
                          size={20}
                          strokeWidth={1.6}
                          className="mx-auto mb-2.5 text-neutral-500"
                        />
                        No products added yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminProducts;
