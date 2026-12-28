import { useAuthStore } from "../../store/useAuthStore";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Heart,
  User,
  LogOut,
  LayoutDashboard,
} from "lucide-react";
import { useCartStore } from "../../store/useCartStore";
import { useWishlistStore } from "../../store/useWishlistStore";
import { useEffect } from "react";

const naveClass = ({ isActive }) =>
  `rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
    isActive
      ? "bg-slate-950 text-white shadow-sm"
      : "text-slate-600 hover:bg-white hover:text-slate-950"
  }`;
const Navbar = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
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
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex items-center h-16 max-w-7xl justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-slate-950"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-white shadow-md shadow-slate-950 transition-transform duration-200 group-hover:scale-105 group-hover:to-blue-600">
            <ShoppingBag size={18} />
          </span>
          <span>
            Shopify<span className="text-blue-600">.</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 rounded-full border border-slate-100 p-1 md:flex">
          <NavLink to="/" className={naveClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={naveClass}>
            Products
          </NavLink>
          {user && user.role === "user" && (
            <>
              <NavLink to="/orders" className={naveClass}>
                Orders
              </NavLink>
              <NavLink to="/wishlist" className={naveClass}>
                <span className="inline-flex items-center gap-1.5">
                  <Heart size={14} />
                  Wishlist
                </span>
              </NavLink>
            </>
          )}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            to="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-700 shadow-xs transition hover:border-blue-600 hover:text-blue-600 active:scale-95"
          >
            <ShoppingBag size={18} />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-[11px] font-bold  text-white shadow-sm ring-2 ring-white">
                {count}
              </span>
            )}
          </Link>
          {user?.role === "admin" && (
            <Link
              className="flex h-10 w-10 items-center justify-center rounded-full border border-l-slate-200/80 bg-white text-slate-700 shadow-xs transition hover:border-blue-600 hover:text-blue-600 active:scale-95"
              to="/admin"
              title="Admin Dashboard"
            >
              <LayoutDashboard size={18} />
            </Link>
          )}
          {user ? (
            <div className="flex items-center gap-1.5 pl-1">
              <Link
                to="/profile"
                className="hidden items-center gap-2 rounded-full border border-slate-200/80 bg-slate-50 py-1.5 pr-3.5 pl-2 text-sm font-medium text-slate-800 transition hover:border-slate-300 hover:bg-white sm:flex"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white">
                  <User size={13} />
                </span>
                <span className="max-w-28 truncate">{user.name}</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  resetCart();
                  resetWishlist();
                  logout();
                  navigate("/");
                }}
                title="Logout"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-white text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 active:scale-95"
              >
                <LogOut size={17} />
              </button>
            </div>
          ) : (
            <div className="felx items-center gap-2 pl-1">
              <Link
                to="/login"
                className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-950"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full px-4 py-2 text-sm font-semibold transition hover:bg-blue-600  active:scale-95 hover:text-white"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
export default Navbar;
