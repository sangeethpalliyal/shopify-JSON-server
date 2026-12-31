import React, { useState } from "react";
import { useAuthStore } from "../../store/useAuthStore";
import { User, Mail, Shield, Check, Save } from "lucide-react";

const Profile = () => {
  const user = useAuthStore((state) => state.user);
  const updateProfile = useAuthStore((state) => state.updateProfile);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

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
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
              <User size={11} strokeWidth={1.8} />
              Account
            </div>
            <h1 className="mt-5 text-4xl font-light leading-none tracking-[-0.03em] text-white sm:text-5xl">
              My profile
            </h1>
          </div>

          {user?.role && (
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-dashed border-white/20 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-300">
              <Shield size={12} className="text-[#D71921]" strokeWidth={1.9} />
              <span>{user.role}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
        <form
          onSubmit={submit}
          className="divide-y divide-dashed divide-white/20 overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A]"
        >
          <div className="p-6 sm:p-7">
            <label className="block">
              <span className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                <User size={12} className="text-[#D71921]" strokeWidth={1.9} />
                Name
              </span>
              <input
                type="text"
                required
                className="w-full rounded-2xl border border-white/15 bg-black px-4 py-3.5 font-mono text-xs text-white outline-none transition-colors focus:border-white/50"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setSaved(false);
                }}
              />
            </label>
          </div>

          <div className="p-6 sm:p-7">
            <label className="block">
              <span className="mb-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                <Mail size={12} className="text-[#D71921]" strokeWidth={1.9} />
                Email
              </span>
              <input
                type="email"
                required
                className="w-full rounded-2xl border border-white/15 bg-black px-4 py-3.5 font-mono text-xs text-white outline-none transition-colors focus:border-white/50"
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

          {error && (
            <div className="bg-[#D71921]/10 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#ff6b70] sm:px-7">
              {error}
            </div>
          )}

          {saved && (
            <div className="inline-flex w-full items-center gap-2.5 bg-white/[0.04] px-6 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white sm:px-7">
              <Check size={14} strokeWidth={2.2} className="text-[#D71921]" />
              Profile updated successfully.
            </div>
          )}

          <div className="p-6 sm:p-7">
            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-white px-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-black transition-colors hover:bg-[#D71921] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={14} strokeWidth={1.9} />
              {busy ? "Saving..." : "Save profile"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Profile;
