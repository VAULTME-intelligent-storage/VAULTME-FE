import { Menu, X } from "lucide-react";
import { ReactNode, useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const SIDEBAR_LINKS = [
  { label: "Tổng quan", to: "/my-account" },
  { label: "Lịch sử đơn hàng", to: "/my-account/orders" },
  { label: "Dự án của tôi", to: "/my-account/projects" },
  { label: "Yêu cầu báo giá", to: "/my-account/rfq" },
  { label: "Cài đặt tài khoản", to: "/my-account/settings" },
];

interface BuyerLayoutProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  children?: ReactNode;
}

const BuyerLayout = ({ title, description, actions, children }: BuyerLayoutProps) => {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const initials = useMemo(() => {
    if (!user?.hoTen) {
      return "VL";
    }
    const segments = user.hoTen.trim().split(" ");
    return segments.slice(-2).map((chunk) => chunk[0]).join("").toUpperCase();
  }, [user]);

  const sidebar = (
    <div className="flex h-full flex-col gap-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 text-slate-600 shadow-sm">
        <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Người mua</p>
        <div className="mt-3 flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-sm font-semibold text-primary">
            {initials}
          </span>
          <div>
            <p className="text-base font-semibold text-slate-900">{user?.hoTen || "Khách hàng"}</p>
            <p className="text-xs text-slate-500">{user?.congTy || "Vật Liệu Pro"}</p>
          </div>
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Truy cập nhanh các chức năng mua sắm, RFQ và thiết lập tài khoản của bạn.
        </p>
      </div>

      <nav className="space-y-1">
        {SIDEBAR_LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`
            }
            onClick={() => setSidebarOpen(false)}
          >
            {link.label}
            <span className="text-xs text-slate-400">›</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 lg:flex-row lg:py-12">
        <aside className="hidden lg:block lg:w-64">{sidebar}</aside>

        <main className="flex-1">
          <div className="mb-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm lg:hidden">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Tài khoản người mua</p>
              <p className="text-base font-semibold text-slate-900">{user?.hoTen || "Khách hàng"}</p>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              Menu
            </button>
          </div>

          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-primary">My Account</p>
                <h1 className="mt-2 text-2xl font-semibold text-slate-900">{title}</h1>
                {description && <p className="mt-2 text-sm text-slate-500">{description}</p>}
              </div>
              {actions && <div className="shrink-0">{actions}</div>}
            </div>
          </section>

          <div className="mt-6 space-y-6">{children}</div>
        </main>
      </div>

      {sidebarOpen && (
        <>
          <button type="button" className="fixed inset-0 bg-slate-900/40 lg:hidden" onClick={() => setSidebarOpen(false)} aria-label="Đóng menu" />
          <aside className="fixed inset-y-0 left-0 z-50 w-72 bg-white p-6 shadow-2xl lg:hidden">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-900">Điều hướng</p>
              <button type="button" onClick={() => setSidebarOpen(false)} className="rounded-full border border-slate-200 p-2 text-slate-600">
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {sidebar}
          </aside>
        </>
      )}
    </div>
  );
};

export default BuyerLayout;
