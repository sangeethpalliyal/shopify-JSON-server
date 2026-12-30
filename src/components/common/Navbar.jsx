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
  `relative px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-200 ${
    isActive
      ? "bg-[#C8F135] text-[#0A0A0A]"
      : "text-neutral-300 hover:bg-white/10 hover:text-white"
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
    <header className="sticky top-0 z-30 border-b border-white/15 bg-[#0A0A0A] text-white">
      <div className="flex h-16 w-full items-stretch justify-between">
        <Link
          to="/"
          className="group flex items-center gap-3.5 border-r border-white/15 px-5 sm:px-7"
        >
          <span className="relative flex h-9 w-9 items-center justify-center bg-[#C8F135] text-[#0A0A0A] transition-transform duration-200 group-hover:-rotate-6">
            <ShoppingBag size={18} strokeWidth={2.4} />
          </span>
          <span className="flex items-baseline gap-1.5">
            <span className="text-xl font-black uppercase italic tracking-[-0.04em] text-white">
              Shopify
            </span>
            <span className="bg-[#C8F135] px-1 py-0.5 text-[9px] font-black uppercase not-italic tracking-[0.16em] text-[#0A0A0A]">
              INTL
            </span>
          </span>
        </Link>

        <nav className="hidden items-center md:flex">
          <div className="flex h-full items-center divide-x divide-white/10 border-x border-white/15">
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
                    <Heart size={13} strokeWidth={2.2} />
                    Wishlist
                  </span>
                </NavLink>
              </>
            )}
          </div>
        </nav>

        <div className="flex items-stretch divide-x divide-white/15 border-l border-white/15">
          <Link
            to="/cart"
            className="relative flex items-center justify-center gap-2 px-5 text-white transition-colors hover:bg-white/10 active:bg-white/15"
          >
            <ShoppingBag size={18} strokeWidth={2} />
            {count > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center bg-[#C8F135] px-1.5 text-[11px] font-black text-[#0A0A0A]">
                {count}
              </span>
            )}
          </Link>

          {user?.role === "admin" && (
            <Link
              className="flex items-center justify-center px-5 text-white transition-colors hover:bg-white/10"
              to="/admin"
              title="Admin Dashboard"
            >
              <LayoutDashboard size={18} strokeWidth={2} />
            </Link>
          )}

          {user ? (
            <>
              <Link
                to="/profile"
                className="hidden items-center gap-2.5 px-5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/10 sm:flex"
              >
                <span className="flex h-6 w-6 items-center justify-center bg-[#C8F135] text-[#0A0A0A]">
                  <User size={13} strokeWidth={2.4} />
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
                className="flex cursor-pointer items-center justify-center px-5 text-neutral-300 transition-colors hover:bg-red-600 hover:text-white"
              >
                <LogOut size={17} strokeWidth={2} />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="flex items-center px-5 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="flex items-center bg-[#C8F135] px-6 text-[11px] font-black uppercase tracking-[0.18em] text-[#0A0A0A] transition-colors hover:bg-white"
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
