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
    <section className="min-h-[calc(100vh-4rem)] w-full bg-[#0A0A0A] text-white">
      <div className="w-full border-b border-white/15">
        <div className="flex flex-col justify-between gap-4 px-6 py-10 sm:flex-row sm:items-end sm:px-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#C8F135] px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#0A0A0A]">
              <User size={12} strokeWidth={2.5} />
              Account
            </div>
            <h1 className="mt-4 text-4xl font-black uppercase italic leading-none tracking-[-0.04em] text-white sm:text-5xl">
              My profile
            </h1>
          </div>

          {user?.role && (
            <div className="inline-flex items-center gap-2 border border-white/15 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-300">
              <Shield size={13} className="text-[#C8F135]" strokeWidth={2.2} />
              <span>{user.role}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-xl px-4 py-12 sm:px-6 lg:px-8">
        <form
          onSubmit={submit}
          className="divide-y divide-white/15 border border-white/15 bg-[#0F0F0F]"
        >
          <div className="p-6 sm:p-7">
            <label className="block">
              <span className="mb-3 inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-neutral-300">
                <User size={14} className="text-[#C8F135]" strokeWidth={2.2} />
                Name
              </span>
              <input
                type="text"
                required
                className="w-full border border-white/15 bg-[#0A0A0A] px-4 py-3.5 text-sm font-medium text-white outline-none transition-colors focus:border-[#C8F135]"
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
              <span className="mb-3 inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-neutral-300">
                <Mail size={14} className="text-[#C8F135]" strokeWidth={2.2} />
                Email
              </span>
              <input
                type="email"
                required
                className="w-full border border-white/15 bg-[#0A0A0A] px-4 py-3.5 text-sm font-medium text-white outline-none transition-colors focus:border-[#C8F135]"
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
              <span className="mb-3 inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.2em] text-neutral-300">
                <Shield
                  size={14}
                  className="text-[#C8F135]"
                  strokeWidth={2.2}
                />
                Role
              </span>
              <input
                disabled
                value={user?.role || ""}
                className="w-full cursor-not-allowed border border-white/10 bg-white/[0.04] px-4 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-neutral-400"
              />
            </label>
          </div>

          {error && (
            <div className="bg-red-950/50 px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-red-300 sm:px-7">
              {error}
            </div>
          )}

          {saved && (
            <div className="inline-flex w-full items-center gap-2.5 bg-[#C8F135]/10 px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-[#C8F135] sm:px-7">
              <Check size={15} strokeWidth={2.5} />
              Profile updated successfully.
            </div>
          )}

          <button
            type="submit"
            disabled={busy}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 bg-[#C8F135] px-6 py-4 text-xs font-black uppercase tracking-[0.2em] text-[#0A0A0A] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={15} strokeWidth={2.4} />
            {busy ? "Saving..." : "Save profile"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Profile;
