import React, { useState } from 'react'
import { useAuthStore } from '../../store/useAuthStore'
import { User, Mail, Shield, Check, Save } from "lucide-react";
const Profile = () => {
  const user = useAuthStore((state) => state.user);
  const updateProfile = useAuthStore((state) => state.updateProfile);
  const[name,setName] = useState(user?.name || "");
  const[email,setEmail] = useState(user?.email || "");
  const[saved,setSaved] = useState(false);
  const[busy,setBusy] = useState(false);
  const[error,setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    setSaved(false);
    try {
      await updateProfile({name:name.trim(),email:email.trim()});
      setSaved(true);
    } catch (error) {
      setError(error?.message || "Could not update the profile")
    }
  }
  return (
   <section className="min-h-[calc(100vh-4rem)] w-full bg-slate-50/70">
      <div className="w-full border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-blue-600" />
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.2em] text-blue-600 uppercase">
              <User size={13} />
              Account
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            My profile
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-xl px-4 py-10 sm:px-6 lg:px-8">
        <form
          onSubmit={submit}
          className="space-y-5 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8"
        >
          <label className="block text-sm font-semibold text-slate-900">
            <span className="mb-1.5 inline-flex items-center gap-2">
              <User size={15} className="text-blue-600" />
              Name
            </span>
            <input
              type="text"
              required
              className="mt-1 w-full rounded-2xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm font-normal text-slate-950 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSaved(false);
              }}
            />
          </label>

          <label className="block text-sm font-semibold text-slate-900">
            <span className="mb-1.5 inline-flex items-center gap-2">
              <Mail size={15} className="text-blue-600" />
              Email
            </span>
            <input
              type="email"
              required
              className="mt-1 w-full rounded-2xl border border-slate-300 bg-slate-50/60 px-4 py-3 text-sm font-normal text-slate-950 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSaved(false);
              }}
            />
          </label>

          <label className="block text-sm font-semibold text-slate-900">
            <span className="mb-1.5 inline-flex items-center gap-2">
              <Shield size={15} className="text-blue-600" />
              Role
            </span>
            <input
              disabled
              value={user?.role || ""}
              className="mt-1 w-full cursor-not-allowed rounded-2xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm font-medium text-slate-500 capitalize"
            />
          </label>

          {error && (
            <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}

          {saved && (
            <p className="inline-flex w-full items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
              <Check size={16} />
              Profile updated successfully.
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.99]"
          >
            <Save size={16} />
            {busy ? "Saving..." : "Save profile"}
          </button>
        </form>
      </div>
    </section>
  )
}

export default Profile