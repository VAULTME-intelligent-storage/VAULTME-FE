import { Navigate, NavLink, Route, Routes } from "react-router-dom";
import StatusBadge from "../components/common/StatusBadge";
import AdminDashboardHome from "./admin/AdminDashboardHome";
import AdminProductApprovalPage from "./admin/AdminProductApprovalPage";
import AdminFinancePage from "./admin/AdminFinancePage";

type NavBadgeVariant = "success" | "warning" | "info" | "danger" | "neutral";

interface NavItem {
  id: string;
  label: string;
  description: string;
  to: string;
  badge?: { label: string; variant: NavBadgeVariant };
}

const NAV_ITEMS: NavItem[] = [
  {
    id: "overview",
    label: "Tổng quan nền tảng",
    description: "GMV, người dùng, audit realtime",
    to: "/admin",
    badge: { label: "Live", variant: "info" },
  },
  {
    id: "marketplace",
    label: "Kiểm duyệt sản phẩm",
    description: "Phê duyệt/khóa listing",
    to: "/admin/marketplace",
    badge: { label: "Pending", variant: "warning" },
  },
  {
    id: "finance",
    label: "Tài chính & Hoa hồng",
    description: "GMV, cân đối nhà cung cấp",
    to: "/admin/finance",
    badge: { label: "5% fee", variant: "neutral" },
  },
];

const AdminDashboardPage = () => {
  return (
    <div className="space-y-6 lg:flex lg:space-y-0 lg:gap-6">
      <aside className="lg:w-80">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.3em] text-orange-500">Marketplace HQ</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Trung tâm điều hành</h1>
          <p className="mt-2 text-sm text-slate-500">
            Điều phối duyệt sản phẩm, theo dõi GMV và kiểm soát dòng tiền trong một bảng điều khiển duy nhất.
          </p>

          <div className="mt-6 space-y-3">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.id}
                to={item.to}
                end={item.to === "/admin"}
                className={({ isActive }) =>
                  `block rounded-2xl border p-4 transition-all duration-200 ${
                    isActive
                      ? "border-slate-900 bg-slate-900 text-white shadow-xl"
                      : "border-slate-200 bg-slate-50/70 hover:border-slate-400 hover:bg-white"
                  }`
                }
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold leading-tight">{item.label}</p>
                    <p className="text-xs text-slate-500/80">
                      {item.description}
                    </p>
                  </div>
                  {item.badge && <StatusBadge label={item.badge.label} variant={item.badge.variant} />}
                </div>
              </NavLink>
            ))}
          </div>
        </div>
      </aside>

      <main className="flex-1 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8">
        <Routes>
          <Route index element={<AdminDashboardHome />} />
          <Route path="marketplace" element={<AdminProductApprovalPage />} />
          <Route path="finance" element={<AdminFinancePage />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default AdminDashboardPage;
