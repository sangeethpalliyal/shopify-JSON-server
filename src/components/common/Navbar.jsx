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
  `relative inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-all duration-200 ${
    isActive
      ? "bg-white text-black"
      : "text-neutral-400 hover:bg-white/10 hover:text-white"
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
    <header className="sticky top-0 z-30 border-b border-dashed border-white/20 bg-black/85 text-white backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="group flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid grid-cols-3 gap-[3px] rounded-full border border-white/20 bg-neutral-950 p-2 transition-colors duration-200 group-hover:border-white/50"
          >
            <span className="h-1 w-1 rounded-full bg-white" />
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span className="h-1 w-1 rounded-full bg-[#D71921]" />
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span className="h-1 w-1 rounded-full bg-white" />
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span className="h-1 w-1 rounded-full bg-white" />
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span className="h-1 w-1 rounded-full bg-white" />
          </span>

          <span className="flex items-center gap-2 font-mono">
            <span className="text-lg font-medium tracking-[0.14em] text-white">
              nStore
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-white/20 px-2 py-0.5 text-[9px] uppercase tracking-[0.22em] text-neutral-400">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
              OS
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-white/15 bg-white/[0.03] p-1 md:flex">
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
                <Heart size={12} strokeWidth={1.8} />
                Wishlist
              </NavLink>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2 font-mono">
          <Link
            to="/cart"
            aria-label="Cart"
            className="relative flex h-9 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-3.5 text-white transition-colors hover:border-white/40 hover:bg-white/10"
          >
            <ShoppingBag size={15} strokeWidth={1.75} />
            {count > 0 && (
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D71921] px-1 text-[10px] font-semibold text-white">
                {count}
              </span>
            )}
          </Link>

          {user?.role === "admin" && (
            <Link
              to="/admin"
              title="Admin Dashboard"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-neutral-300 transition-colors hover:border-white/40 hover:bg-white/10 hover:text-white"
            >
              <LayoutDashboard size={15} strokeWidth={1.75} />
            </Link>
          )}

          {user ? (
            <>
              <Link
                to="/profile"
                className="hidden h-9 items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] pl-1.5 pr-3.5 text-[11px] uppercase tracking-[0.16em] text-neutral-200 transition-colors hover:border-white/40 hover:bg-white/10 sm:flex"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-black">
                  <User size={12} strokeWidth={2} />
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
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-neutral-400 transition-colors hover:border-[#D71921] hover:bg-[#D71921] hover:text-white"
              >
                <LogOut size={15} strokeWidth={1.75} />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="flex h-9 items-center rounded-full border border-white/15 px-4 text-[11px] uppercase tracking-[0.2em] text-neutral-300 transition-colors hover:border-white/40 hover:text-white"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="flex h-9 items-center rounded-full bg-white px-4 text-[11px] font-medium uppercase tracking-[0.2em] text-black transition-colors hover:bg-[#D71921] hover:text-white"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
