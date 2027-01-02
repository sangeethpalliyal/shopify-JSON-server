import React, { useState } from "react";
import { useAuthStore } from "../../store/useAuthStore";
import { User, Mail, Shield, Check, Save } from "lucide-react";
import usePageTitle from "../../hooks/usePageTitle";

const Profile = () => {
  const user = useAuthStore((state) => state.user);
  const updateProfile = useAuthStore((state) => state.updateProfile);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  usePageTitle("My profile")
  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    setSaved(false);
    try {
      await updateProfile({ name: name.trim(), email: email.trim() });
      setSaved(true);
    } catch (error) {
      setError(error?.message || "Could not update the profile");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-4rem)] w-full bg-black text-white">
      <div className="w-full border-b border-dashed border-white/20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 py-10 sm:flex-row sm:items-end sm:px-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300 transition-colors duration-300 hover:border-white/35">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
              <User size={11} strokeWidth={1.8} />
              Account
            </div>
            <h1 className="mt-5 text-4xl font-light leading-none tracking-[-0.03em] text-white sm:text-5xl">
              My profile
            </h1>
          </div>

          {user?.role && (
            <div className="group/role inline-flex w-fit items-center gap-2 rounded-full border border-dashed border-white/20 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-300 transition-colors duration-300 hover:border-white/40 hover:text-white">
              <Shield
                size={12}
                className="text-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/role:scale-115"
                strokeWidth={1.9}
              />
              <span>{user.role}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
        <form
          onSubmit={submit}
          className="divide-y divide-dashed divide-white/20 overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30"
        >
          <div className="group/field p-6 transition-colors duration-300 focus-within:bg-white/[0.02] sm:p-7">
            <label className="block">
              <span className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400 transition-colors duration-300 group-focus-within/field:text-white">
                <User
                  size={12}
                  className="text-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within/field:scale-115"
                  strokeWidth={1.9}
                />
                Name
              </span>
              <input
                type="text"
                required
                className="w-full rounded-2xl border border-white/15 bg-black px-4 py-3.5 font-mono text-xs text-white outline-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30 focus:border-white/60 focus:shadow-[0_0_0_3px_rgba(215,25,33,0.18)]"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setSaved(false);
                }}
              />
            </label>
          </div>

          <div className="group/field p-6 transition-colors duration-300 focus-within:bg-white/[0.02] sm:p-7">
            <label className="block">
              <span className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400 transition-colors duration-300 group-focus-within/field:text-white">
                <Mail
                  size={12}
                  className="text-[#D71921] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within/field:scale-115"
                  strokeWidth={1.9}
                />
                Email
              </span>
              <input
                type="email"
                required
                className="w-full rounded-2xl border border-white/15 bg-black px-4 py-3.5 font-mono text-xs text-white outline-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30 focus:border-white/60 focus:shadow-[0_0_0_3px_rgba(215,25,33,0.18)]"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSaved(false);
                }}
              />
            </label>
          </div>

          <div className="p-6 sm:p-7">
            <label className="block">
              <span className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                <Shield
                  size={12}
                  className="text-[#D71921]"
                  strokeWidth={1.9}
                />
                Role
              </span>
              <input
                disabled
                value={user?.role || ""}
                className="w-full cursor-not-allowed rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-4 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500"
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
              <div className="bg-[#D71921]/10 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#ff6b70] sm:px-7">
                {error}
              </div>
            </div>
          </div>

          <div
            aria-hidden={!saved}
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              saved
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="inline-flex w-full items-center gap-2.5 bg-white/[0.04] px-6 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white sm:px-7">
                <Check size={14} strokeWidth={2.2} className="text-[#D71921]" />
                Profile updated successfully.
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-7">
            <button
              type="submit"
              disabled={busy}
              className={`group/save relative inline-flex h-11 w-full cursor-pointer items-center justify-center overflow-hidden rounded-full px-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] transition-[color,box-shadow,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 ${
                saved
                  ? "bg-[#D71921] text-white shadow-[0_10px_28px_rgba(215,25,33,0.45)]"
                  : "bg-white text-black hover:text-white hover:shadow-[0_10px_28px_rgba(215,25,33,0.4)]"
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D71921] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  saved
                    ? "scale-100"
                    : "scale-0 group-hover/save:scale-100 group-disabled/save:scale-0"
                }`}
              />

              <span
                className={`relative z-10 inline-flex items-center gap-2.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  saved
                    ? "-translate-y-3 opacity-0"
                    : "translate-y-0 opacity-100"
                }`}
              >
                <Save
                  size={14}
                  strokeWidth={1.9}
                  className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/save:scale-110"
                />
                <span>{busy ? "Saving..." : "Save profile"}</span>
              </span>

              <span
                aria-hidden="true"
                className={`absolute z-10 inline-flex items-center gap-2 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  saved
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0"
                }`}
              >
                <Check size={14} strokeWidth={2.5} />
                <span>Saved</span>
              </span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Profile;
