import React, { useState } from "react";
import { useAuthStore } from "../../store/useAuthStore";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, Check } from "lucide-react";
import usePageTitle from "../../hooks/usePageTitle";

const Register = () => {
  const register = useAuthStore((state) => state.register);
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState("user");
  const [error, setError] = useState("");
  const [roleOpen, setRoleOpen] = useState(false);
  usePageTitle("Register")
  const accountOptions = [
    { value: "user", label: "Customer" },
    { value: "admin", label: "Admin" },
  ];

  const activeAccountLabel =
    accountOptions.find((o) => o.value === accountType)?.label || "Customer";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const user = await register({ name, email, password, role: accountType });
      navigate(user.role === "admin" ? "/admin" : "/");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <section
      className="flex min-h-screen items-center justify-center bg-black px-4 py-12 text-white"
      onClick={() => {
        if (roleOpen) setRoleOpen(false);
      }}
    >
      <div className="group/card w-full max-w-md rounded-3xl border border-white/15 bg-[#0A0A0A] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30">
        <div className="border-b border-dashed border-white/20 p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-black text-white transition-[border-color,box-shadow,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-105 group-hover/card:border-[#D71921] group-hover/card:shadow-[0_8px_24px_rgba(215,25,33,0.35)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-100"
              />
              <svg
                className="relative z-10 h-5 w-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-110"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.75}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z"
                />
              </svg>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-300 transition-colors duration-300 group-hover/card:border-white/35">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D71921]" />
              Onboarding
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-light leading-none tracking-[-0.03em] text-white">
            Create account
          </h1>
          <p className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400">
            Sign up to get started with your shopping account
          </p>
        </div>

        <form
          className="divide-y divide-dashed divide-white/20"
          onSubmit={handleSubmit}
        >
          <div
            className="p-6 sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="mb-2.5 block font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
              Account Type
            </span>
            <div className="relative">
              <button
                type="button"
                onClick={() => setRoleOpen((prev) => !prev)}
                className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-2xl border border-white/15 bg-black px-4 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-200 outline-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/40"
              >
                <span className="truncate">{activeAccountLabel}</span>
                <ChevronDown
                  size={14}
                  strokeWidth={1.9}
                  className={`shrink-0 text-neutral-400 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    roleOpen ? "rotate-180 text-[#D71921]" : ""
                  }`}
                />
              </button>

              <div
                aria-hidden={!roleOpen}
                className={`absolute left-0 right-0 top-full z-30 mt-2 origin-top rounded-2xl border border-white/20 bg-[#0A0A0A]/95 p-1.5 shadow-2xl backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  roleOpen
                    ? "translate-y-0 scale-100 opacity-100"
                    : "pointer-events-none -translate-y-2 scale-95 opacity-0"
                }`}
              >
                {accountOptions.map((opt) => {
                  const selected = accountType === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      tabIndex={roleOpen ? 0 : -1}
                      onClick={() => {
                        setAccountType(opt.value);
                        setRoleOpen(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        selected
                          ? "bg-white text-black"
                          : "text-neutral-300 hover:translate-x-0.5 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span className="truncate">{opt.label}</span>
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

          <div className="group/field p-6 transition-colors duration-300 focus-within:bg-white/[0.02] sm:px-8">
            <label className="block">
              <span className="mb-2.5 block font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400 transition-colors duration-300 group-focus-within/field:text-white">
                Full name
              </span>
              <input
                type="text"
                required
                placeholder="Enter your full name"
                className="w-full rounded-2xl border border-white/15 bg-black px-4 py-3.5 font-mono text-xs text-white placeholder:text-neutral-500 outline-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30 focus:border-white/60 focus:shadow-[0_0_0_3px_rgba(215,25,33,0.18)]"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
          </div>

          <div className="group/field p-6 transition-colors duration-300 focus-within:bg-white/[0.02] sm:px-8">
            <label className="block">
              <span className="mb-2.5 block font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400 transition-colors duration-300 group-focus-within/field:text-white">
                Email
              </span>
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-2xl border border-white/15 bg-black px-4 py-3.5 font-mono text-xs text-white placeholder:text-neutral-500 outline-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30 focus:border-white/60 focus:shadow-[0_0_0_3px_rgba(215,25,33,0.18)]"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </div>

          <div className="group/field p-6 transition-colors duration-300 focus-within:bg-white/[0.02] sm:px-8">
            <label className="block">
              <span className="mb-2.5 block font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400 transition-colors duration-300 group-focus-within/field:text-white">
                Password
              </span>
              <input
                type="password"
                minLength="4"
                required
                placeholder="Minimum 4 characters"
                className="w-full rounded-2xl border border-white/15 bg-black px-4 py-3.5 font-mono text-xs text-white placeholder:text-neutral-500 outline-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30 focus:border-white/60 focus:shadow-[0_0_0_3px_rgba(215,25,33,0.18)]"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
              <div className="bg-[#D71921]/10 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#ff6b70] sm:px-8">
                {error}
              </div>
            </div>
          </div>

          <div className="p-6 sm:px-8">
            <button
              className="group/submit relative h-11 w-full cursor-pointer overflow-hidden rounded-full bg-white px-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-black transition-[color,box-shadow,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white hover:shadow-[0_10px_28px_rgba(215,25,33,0.45)] active:scale-95"
              type="submit"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[145%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/submit:scale-100"
              />
              <span className="relative z-10">Register</span>
            </button>
          </div>

          <p className="px-6 py-5 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400 sm:px-8">
            Already registered?{" "}
            <Link
              to="/login"
              className="text-white underline decoration-[#D71921] underline-offset-4 transition-colors duration-300 hover:text-[#D71921]"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Register;
