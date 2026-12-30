import React, { useState } from "react";
import { useAuthStore } from "../../store/useAuthStore";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const register = useAuthStore((state) => state.register);
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState("user");
  const [error, setError] = useState("");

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
    <section className="flex min-h-screen items-center justify-center bg-[#0A0A0A] px-4 py-12 text-white">
      <div className="w-full max-w-md border border-white/15 bg-[#0F0F0F]">
        <div className="border-b border-white/15 p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center bg-[#C8F135] text-[#0A0A0A]">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z"
                />
              </svg>
            </div>
            <span className="border border-white/15 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#C8F135]">
              Onboarding
            </span>
          </div>

          <h1 className="mt-5 text-4xl font-black uppercase italic leading-none tracking-[-0.04em] text-white">
            Create account
          </h1>
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-neutral-400">
            Sign up to get started with your shopping account
          </p>
        </div>

        <form className="divide-y divide-white/15" onSubmit={handleSubmit}>
          <div className="p-6 sm:px-8">
            <label className="block">
              <span className="mb-2.5 block text-[11px] font-black uppercase tracking-[0.2em] text-neutral-300">
                Account Type
              </span>
              <select
                className="w-full border border-white/15 bg-[#0A0A0A] px-4 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white outline-none transition-colors focus:border-[#C8F135]"
                value={accountType}
                onChange={(e) => setAccountType(e.target.value)}
              >
                <option value="user">Customer</option>
                <option value="admin">Admin</option>
              </select>
            </label>
          </div>

          <div className="p-6 sm:px-8">
            <label className="block">
              <span className="mb-2.5 block text-[11px] font-black uppercase tracking-[0.2em] text-neutral-300">
                Full name
              </span>
              <input
                type="text"
                required
                placeholder="Enter your full name"
                className="w-full border border-white/15 bg-[#0A0A0A] px-4 py-3.5 text-sm font-medium text-white placeholder:text-neutral-500 outline-none transition-colors focus:border-[#C8F135]"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
          </div>

          <div className="p-6 sm:px-8">
            <label className="block">
              <span className="mb-2.5 block text-[11px] font-black uppercase tracking-[0.2em] text-neutral-300">
                Email
              </span>
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="w-full border border-white/15 bg-[#0A0A0A] px-4 py-3.5 text-sm font-medium text-white placeholder:text-neutral-500 outline-none transition-colors focus:border-[#C8F135]"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </div>

          <div className="p-6 sm:px-8">
            <label className="block">
              <span className="mb-2.5 block text-[11px] font-black uppercase tracking-[0.2em] text-neutral-300">
                Password
              </span>
              <input
                type="password"
                minLength="4"
                required
                placeholder="Minimum 4 characters"
                className="w-full border border-white/15 bg-[#0A0A0A] px-4 py-3.5 text-sm font-medium text-white placeholder:text-neutral-500 outline-none transition-colors focus:border-[#C8F135]"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
          </div>

          {error && (
            <div className="bg-red-950/50 px-6 py-4 text-xs font-bold uppercase tracking-[0.12em] text-red-300 sm:px-8">
              {error}
            </div>
          )}

          <button
            className="w-full cursor-pointer bg-[#C8F135] px-6 py-4 text-xs font-black uppercase tracking-[0.2em] text-[#0A0A0A] transition-colors hover:bg-white"
            type="submit"
          >
            Register
          </button>

          <p className="px-6 py-4 text-center text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-400 sm:px-8">
            Already registered?{" "}
            <Link
              to="/login"
              className="text-[#C8F135] underline-offset-4 transition-colors hover:text-white hover:underline"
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
