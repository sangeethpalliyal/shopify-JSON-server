import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Heart,
  User,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
} from "lucide-react";
import { useAuthStore } from "../../store/useAuthStore";
import { useCartStore } from "../../store/useCartStore";
import { useWishlistStore } from "../../store/useWishlistStore";

const navClass = ({ isActive }) =>
  `group/nav relative inline-flex items-center gap-2 overflow-hidden rounded-full px-3 lg:px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] lg:tracking-[0.2em] whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
    isActive
      ? "bg-white text-black shadow-[0_6px_20px_rgba(255,255,255,0.16)]"
      : "text-neutral-400 hover:bg-white/10 hover:text-white"
  }`;

const mobileNavClass = ({ isActive }) =>
  `flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
    isActive
      ? "bg-white text-black"
      : "text-neutral-300 hover:translate-x-1 hover:bg-white/10 hover:text-white"
  }`;

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const fetchCart = useCartStore((state) => state.fetchCart);
  const resetCart = useCartStore((state) => state.resetCart);
  const fetchWishlist = useWishlistStore((state) => state.fetchWishlist);
  const resetWishlist = useWishlistStore((state) => state.resetWishlist);

  const count = useCartStore((state) =>
    state.items.reduce((p, c) => p + c.quantity, 0),
  );

  useEffect(() => {
    if (user?.id) {
      fetchCart(user.id);
      fetchWishlist(user.id);
    } else {
      resetCart();
      resetWishlist();
    }
  }, [user?.id, fetchCart, resetCart, fetchWishlist, resetWishlist]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    resetCart();
    resetWishlist();
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-dashed border-white/20 bg-black/85 text-white backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-2 sm:gap-3"
        >
          <span
            aria-hidden="true"
            className="grid grid-cols-3 gap-[3px] rounded-full border border-white/20 bg-neutral-950 p-1.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-90 group-hover:border-[#D71921]/70 sm:p-2"
          >
            <span className="h-1 w-1 rounded-full bg-white" />
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span className="h-1 w-1 rounded-full bg-[#D71921] transition-transform duration-300 group-hover:scale-125" />
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span className="h-1 w-1 rounded-full bg-white" />
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span className="h-1 w-1 rounded-full bg-white" />
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span className="h-1 w-1 rounded-full bg-white" />
          </span>
          <span className="flex items-center gap-1.5 font-mono sm:gap-2">
            <span className="text-base font-medium tracking-[0.14em] text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:tracking-[0.2em] sm:text-lg">
              nStore
            </span>
            <span className="hidden items-center gap-1 rounded-full border border-white/20 px-2 py-0.5 text-[9px] uppercase tracking-[0.22em] text-neutral-400 transition-colors duration-300 group-hover:border-white/40 group-hover:text-neutral-200 min-[380px]:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D71921] animate-pulse" />
              OS
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-white/15 bg-white/[0.03] p-1 md:flex"
        >
          <NavLink to="/" className={navClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={navClass}>
            Products
          </NavLink>
          {user && user.role === "user" && (
            <>
              <NavLink to="/orders" className={navClass}>
                Orders
              </NavLink>
              <NavLink to="/wishlist" className={navClass}>
                <Heart
                  size={12}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/nav:scale-115"
                />
                Wishlist
              </NavLink>
            </>
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-1.5 font-mono sm:gap-2">
          <Link
            to="/cart"
            aria-label="Cart"
            className="group/cart relative flex h-9 items-center justify-center gap-1.5 overflow-hidden rounded-full border border-white/15 bg-white/[0.03] px-2.5 text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#D71921] hover:text-white hover:shadow-[0_8px_24px_rgba(215,25,33,0.35)] active:scale-95 sm:gap-2 sm:px-3.5"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cart:scale-100"
            />
            <ShoppingBag
              size={15}
              strokeWidth={1.75}
              className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cart:-translate-y-0.5"
            />
            {count > 0 && (
              <span
                key={count}
                className="relative z-10 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D71921] px-1 text-[10px] font-semibold text-white transition-colors duration-300 group-hover/cart:bg-white group-hover/cart:text-black"
              >
                {count}
              </span>
            )}
          </Link>

          {user?.role === "admin" && (
            <Link
              to="/admin"
              title="Admin Dashboard"
              aria-label="Admin Dashboard"
              className="group/admin hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-neutral-300 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/40 hover:bg-white/10 hover:text-white active:scale-90 sm:flex"
            >
              <LayoutDashboard
                size={15}
                strokeWidth={1.75}
                className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/admin:scale-110"
              />
            </Link>
          )}

          {user ? (
            <>
              <Link
                to="/profile"
                className="group/profile hidden h-9 items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] pl-1.5 pr-3.5 text-[11px] uppercase tracking-[0.16em] text-neutral-200 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/40 hover:bg-white/10 active:scale-95 sm:flex"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/profile:scale-110">
                  <User size={12} strokeWidth={2} />
                </span>
                <span className="max-w-20 truncate lg:max-w-32">
                  {user.name}
                </span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                title="Logout"
                aria-label="Logout"
                className="group/logout relative hidden h-9 w-9 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white/[0.03] text-neutral-400 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#D71921] hover:text-white active:scale-90 sm:flex"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 scale-0 rounded-full bg-[#D71921] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/logout:scale-100"
                />
                <LogOut
                  size={15}
                  strokeWidth={1.75}
                  className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/logout:translate-x-0.5"
                />
              </button>
            </>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                to="/login"
                className="flex h-9 items-center rounded-full border border-white/15 px-3.5 text-[11px] uppercase tracking-[0.18em] text-neutral-300 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/50 hover:bg-white/10 hover:text-white active:scale-95 lg:px-4"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="group/reg relative flex h-9 items-center overflow-hidden rounded-full bg-white px-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-black transition-[color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white hover:shadow-[0_8px_24px_rgba(215,25,33,0.4)] active:scale-95 lg:px-4"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#D71921] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/reg:scale-100"
                />
                <span className="relative z-10">Register</span>
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-neutral-200 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/40 hover:bg-white/10 active:scale-90 md:hidden"
          >
            <Menu
              size={16}
              strokeWidth={1.75}
              className={`absolute transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                menuOpen
                  ? "rotate-90 scale-50 opacity-0"
                  : "rotate-0 scale-100 opacity-100"
              }`}
            />
            <X
              size={16}
              strokeWidth={1.75}
              className={`absolute transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                menuOpen
                  ? "rotate-0 scale-100 opacity-100"
                  : "-rotate-90 scale-50 opacity-0"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile / Small Tablet Drawer */}
      <div
        aria-hidden={!menuOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          menuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="border-t border-dashed border-white/15 bg-black/95 px-4 pb-5 pt-3"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              <NavLink
                to="/"
                tabIndex={menuOpen ? 0 : -1}
                className={mobileNavClass}
              >
                Home
              </NavLink>
              <NavLink
                to="/products"
                tabIndex={menuOpen ? 0 : -1}
                className={mobileNavClass}
              >
                Products
              </NavLink>
              {user && user.role === "user" && (
                <>
                  <NavLink
                    to="/orders"
                    tabIndex={menuOpen ? 0 : -1}
                    className={mobileNavClass}
                  >
                    Orders
                  </NavLink>
                  <NavLink
                    to="/wishlist"
                    tabIndex={menuOpen ? 0 : -1}
                    className={mobileNavClass}
                  >
                    <Heart size={14} strokeWidth={1.8} />
                    Wishlist
                  </NavLink>
                </>
              )}
              {user?.role === "admin" && (
                <NavLink
                  to="/admin"
                  tabIndex={menuOpen ? 0 : -1}
                  className={mobileNavClass}
                >
                  <LayoutDashboard size={14} strokeWidth={1.8} />
                  Admin Dashboard
                </NavLink>
              )}
            </div>

            <div className="mx-auto mt-3 max-w-7xl border-t border-white/10 pt-3 sm:hidden">
              {user ? (
                <div className="flex flex-col gap-2">
                  <Link
                    to="/profile"
                    tabIndex={menuOpen ? 0 : -1}
                    className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.03] px-3.5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-neutral-200 transition-colors hover:border-white/40"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-black">
                      <User size={12} strokeWidth={2} />
                    </span>
                    <span className="truncate">{user.name}</span>
                  </Link>
                  <button
                    type="button"
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={handleLogout}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-3.5 py-2.5 font-mono text-xs uppercase tracking-[0.18em] text-neutral-300 transition-colors hover:border-[#D71921] hover:bg-[#D71921] hover:text-white"
                  >
                    <LogOut size={14} strokeWidth={1.75} />
                    Logout
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2 font-mono">
                  <Link
                    to="/login"
                    tabIndex={menuOpen ? 0 : -1}
                    className="flex h-10 items-center justify-center rounded-full border border-white/15 text-[11px] uppercase tracking-[0.18em] text-neutral-200 transition-colors hover:border-white/40"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    tabIndex={menuOpen ? 0 : -1}
                    className="flex h-10 items-center justify-center rounded-full bg-white text-[11px] font-medium uppercase tracking-[0.18em] text-black transition-colors hover:bg-[#D71921] hover:text-white"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
