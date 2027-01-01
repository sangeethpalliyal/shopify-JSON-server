import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useProductStore } from "../../store/useProductStore";
import {
  ShieldCheck,
  Tags,
  Plus,
  Trash2,
  Info,
  ArrowUpRight,
} from "lucide-react";

const AdminCategories = () => {
  const categories = useProductStore((state) => state.categories);
  const fetchProducts = useProductStore((state) => state.fetchProducts);
  const saveCategory = useProductStore((state) => state.saveCategory);
  const removeCategory = useProductStore((state) => state.removeCategory);

  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const submit = async (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return setError("Category name is required");

    if (
      categories.some(
        (c) => (c.name || "").toLowerCase() === trimmed.toLowerCase()
      )
    ) {
      return setError("Category already exists");
    }

    const beforeCount = categories.length;
    setError("");
    setBusy(true);

    try {
      await saveCategory(trimmed);
      await fetchProducts();
      setName("");
    } catch {
      await fetchProducts();
      const latest = useProductStore.getState().categories;
      const added =
        latest.length > beforeCount ||
        latest.some(
          (c) => (c.name || "").toLowerCase() === trimmed.toLowerCase()
        );

      if (added) {
        setName("");
      } else {
        setError("Could not add category");
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-4rem)] w-full bg-black text-white">
      {/* Top Masthead */}
      <div className="w-full border-b border-dashed border-white/20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-10 sm:flex-row sm:items-end sm:px-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300 transition-colors duration-300 hover:border-white/35">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
              <ShieldCheck size={11} strokeWidth={1.8} />
              nStore // Taxonomy
            </div>
            <div className="mt-5 flex flex-wrap items-baseline gap-4">
              <h1 className="text-4xl font-light leading-none tracking-[-0.03em] text-white sm:text-5xl">
                Category management
              </h1>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400 tabular-nums">
                {categories.length}{" "}
                {categories.length === 1 ? "category" : "categories"}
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

      {/* Main Content */}
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
        {/* Add Category Form */}
        <form
          onSubmit={submit}
          className="overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30"
        >
          <div className="group/field flex flex-col gap-3 p-5 transition-colors duration-300 focus-within:bg-white/[0.02] sm:flex-row sm:items-center sm:p-6">
            <div className="relative flex-1">
              <Tags
                size={14}
                strokeWidth={1.9}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within/field:scale-110"
              />
              <input
                required
                aria-label="New category name"
                placeholder="New category name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-2xl border border-white/15 bg-black py-3.5 pl-11 pr-4 font-mono text-xs text-white placeholder:text-neutral-500 outline-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30 focus:border-white/60 focus:shadow-[0_0_0_3px_rgba(215,25,33,0.18)]"
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="group/add relative inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-black transition-[color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white hover:shadow-[0_10px_28px_rgba(215,25,33,0.45)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/add:scale-100 group-disabled/add:scale-0 motion-reduce:transition-none"
              />
              <Plus
                size={14}
                strokeWidth={2}
                className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/add:rotate-90"
              />
              <span className="relative z-10">{busy ? "Adding..." : "Add"}</span>
            </button>
          </div>

          <div
            aria-hidden={!error}
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              error
                ? "grid-rows-[1fr] border-t border-dashed border-white/20 opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <p
                role="alert"
                className="bg-[#D71921]/10 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#ff6b70]"
              >
                {error}
              </p>
            </div>
          </div>
        </form>

        {/* Category Ledger */}
        <div>
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
            Groups // {String(categories.length).padStart(2, "0")}
          </p>

          <div className="divide-y divide-dashed divide-white/15 overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30">
            {categories.map((c, idx) => (
              <div
                key={c.id}
                className="group/item flex items-center justify-between gap-4 px-6 py-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.03]"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-black text-white transition-[border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:border-[#D71921] group-hover/item:shadow-[0_6px_20px_rgba(215,25,33,0.35)] motion-reduce:transition-none">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:scale-100 motion-reduce:transition-none"
                    />
                    <Tags
                      size={14}
                      strokeWidth={1.75}
                      className="relative z-10"
                    />
                  </span>

                  <div className="min-w-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:translate-x-1 motion-reduce:transition-none">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 tabular-nums">
                      TAX // {String(idx + 1).padStart(2, "0")}
                    </p>
                    <p className="truncate text-sm font-normal text-white">
                      {c.name}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={async () => {
                    if (confirm("Delete category?")) {
                      await removeCategory(c.id);
                      await fetchProducts();
                    }
                  }}
                  className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.03] px-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-300 transition-colors duration-300 hover:border-[#D71921] hover:bg-[#D71921] hover:text-white"
                >
                  <Trash2 size={12} strokeWidth={1.8} />
                  Delete
                </button>
              </div>
            ))}

            {!categories.length && (
              <div className="px-6 py-12 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-400">
                <Tags
                  size={20}
                  strokeWidth={1.6}
                  className="mx-auto mb-2.5 text-neutral-500"
                />
                No categories added yet.
              </div>
            )}
          </div>
        </div>

        {/* Notice */}
        <p className="flex items-start gap-2.5 rounded-2xl border border-dashed border-white/20 bg-[#0A0A0A] px-5 py-4 font-mono text-[11px] leading-relaxed text-neutral-400">
          <Info
            size={14}
            strokeWidth={1.9}
            className="mt-0.5 shrink-0 text-[#D71921]"
          />
          <span>
            Deleting a category does not automatically update existing products
            assigned to it.
          </span>
        </p>
      </div>
    </section>
  );
};

export default AdminCategories;
