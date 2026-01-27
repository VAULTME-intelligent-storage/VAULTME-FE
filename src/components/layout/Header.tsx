import clsx from "clsx";
import { Search, ShoppingCart, UserRound } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

const NAV_LINKS = [
  { label: "Trang chủ", to: "/" },
  { label: "Danh mục", to: "/products" },
  { label: "RFQ Hub", to: "/my-account/rfq" },
  { label: "Supplier", to: "/supplier" },
  { label: "Quản trị", to: "/admin" },
];

const friendlyRole: Record<string, string> = {
  admin: "Quản trị",
  supplier: "Nhà cung cấp",
  buyer: "Người mua",
};

const Header = () => {
  const { user, role, logout } = useAuth();
  const { cartCount } = useCart();
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const initials = useMemo(() => {
    if (!user) {
      return "VL";
    }
    const parts = user.hoTen.trim().split(" ");
    return parts.slice(-2).map((chunk) => chunk[0]).join("").toUpperCase();
  }, [user]);

  const roleLabel = role ? friendlyRole[role] : "Khách";

  const primaryCta = useMemo(() => {
    if (role === "supplier") {
      return { label: "Bảng điều phối", to: "/supplier" };
    }
    if (role === "buyer") {
      return { label: "Trung tâm RFQ", to: "/my-account/rfq" };
    }
    if (role === "admin") {
      return { label: "Console quản trị", to: "/admin" };
    }
    return { label: "Đăng ký đối tác", to: "/register" };
  }, [role]);

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-white/10 bg-white/5 text-[0.78rem] text-slate-100 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-10">
          <p className="font-medium">
            Sàn trung gian vật liệu xây dựng kết nối {"> 5.000"} nhà cung cấp xác thực.
          </p>
          <div className="flex items-center gap-4 text-white/70">
            <span>Hotline: 1900 1234</span>
            <span className="hidden sm:inline">Email: hello@vatlieupro.com</span>
          </div>
        </div>
      </div>

      <div className="border-b border-white/5 bg-white/95 text-slate-900 shadow-lg shadow-slate-900/5 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-3 sm:px-6 lg:px-10">
          <Link className="flex items-center gap-3 text-lg font-bold text-slate-900" to="/">
            <img
              src="/assets/branding/material.png"
              alt="Material Hub"
              className="h-11 w-11 rounded-2xl object-cover"
            />
            <span className="font-display text-xl tracking-tight">Material Hub</span>
          </Link>

          <div className="hidden flex-1 items-center md:flex">
            <div className="relative w-full">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <input
                type="search"
                placeholder="Tìm vật liệu, nhà cung cấp hoặc RFQ..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-white px-11 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 shadow-inner outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
              />
            </div>
          </div>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                className={({ isActive }) =>
                  clsx(
                    "relative rounded-xl px-3 py-2 text-sm font-semibold transition",
                    isActive
                      ? "text-primary after:absolute after:inset-x-2 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-primary"
                      : "text-slate-500 hover:text-primary"
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <Link
              to="/cart"
              className="relative inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:border-primary/60 hover:text-primary"
            >
              <ShoppingCart className="h-5 w-5" aria-hidden="true" />
              <span className="hidden sm:inline">Giỏ hàng</span>
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link
              to={primaryCta.to}
              className="hidden items-center justify-center rounded-full bg-gradient-to-r from-primary to-primary/80 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-primary/40 transition hover:shadow-lg hover:shadow-primary/50 sm:inline-flex"
            >
              {primaryCta.label}
            </Link>

            <div className="relative" ref={menuRef}>
              {user ? (
                <>
                  <button
                    type="button"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-2 py-1.5 text-left shadow-sm transition hover:border-primary/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/20 text-sm font-semibold text-secondary">
                      {initials}
                    </div>
                    <div className="hidden text-xs text-slate-500 sm:block">
                      <p className="font-semibold text-slate-900">{user.hoTen}</p>
                      <p>{roleLabel}</p>
                    </div>
                  </button>

                  {menuOpen && (
                    <div className="absolute right-0 top-14 w-72 rounded-2xl border border-white/70 bg-white/95 p-1 text-slate-700 shadow-xl">
                      <div className="rounded-xl bg-slate-50/90 px-4 py-3 text-sm">
                        <p className="font-semibold text-slate-900">{user.hoTen}</p>
                        <p className="text-slate-500">{user.email}</p>
                      </div>
                      <button
                        type="button"
                        className="w-full rounded-xl px-4 py-3 text-left text-sm text-slate-600 transition hover:bg-primary/5 hover:text-primary"
                      >
                        Hồ sơ cá nhân
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          logout();
                          setMenuOpen(false);
                        }}
                        className="w-full rounded-xl px-4 py-3 text-left text-sm text-rose-500 transition hover:bg-rose-50"
                      >
                        Đăng xuất
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:border-primary/60 hover:text-primary"
                >
                  <UserRound className="h-4 w-4" aria-hidden="true" />
                  Đăng nhập
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 px-4 py-3 md:hidden">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              type="search"
              placeholder="Tìm kiếm nhanh..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-white px-11 py-2 text-sm text-slate-700 placeholder:text-slate-400 shadow-inner outline-none transition focus:border-primary"
            />
          </div>
          <div className="mt-3 flex snap-x gap-2 overflow-x-auto">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                className={({ isActive }) =>
                  clsx(
                    "snap-start rounded-full px-4 py-1.5 text-sm font-semibold",
                    isActive ? "bg-primary/10 text-primary" : "bg-slate-100 text-slate-600"
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
