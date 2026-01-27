import { useEffect, useMemo, useState } from "react";
import StatusBadge from "../../components/common/StatusBadge";
import { getOrders, getUsers, MockOrder } from "../../services/mock/api";
import type { User } from "../../services/mock/data";

const AUDIT_ROWS = [
  { id: "AUD-2048", action: "Cập nhật hạn mức supplier", actor: "Vũ Minh Quân", time: "25/01/2026 10:22" },
  { id: "AUD-2049", action: "Khóa tài khoản buyer", actor: "Nguyễn Thị Mai", time: "25/01/2026 08:17" },
  { id: "AUD-2050", action: "Duyệt RFQ VIP", actor: "Phạm Hoàng", time: "24/01/2026 21:10" },
];

const COMMISSION_RATE = 0.05;

const AdminDashboardHome = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [orders, setOrders] = useState<MockOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      setLoading(true);
      try {
        const [userData, orderData] = await Promise.all([getUsers(), getOrders()]);
        if (!isMounted) {
          return;
        }
        setUsers(userData);
        setOrders(orderData);
      } catch (error) {
        console.error("Không thể tải dữ liệu quản trị", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();
    return () => {
      isMounted = false;
    };
  }, []);

  const activeSuppliers = useMemo(
    () => users.filter((user) => user.vaiTro === "nha_cung_cap" && user.trangThai === "dang_hoat_dong").length,
    [users]
  );

  const activeBuyers = useMemo(
    () => users.filter((user) => user.vaiTro === "nguoi_mua" && user.trangThai === "dang_hoat_dong").length,
    [users]
  );

  const newUsersThisWeek = useMemo(() => Math.max(users.length - 3, 0), [users.length]);

  const totalGMV = useMemo(() => orders.reduce((sum, order) => sum + order.tongGiaTri, 0), [orders]);

  const completedValue = useMemo(
    () => orders.filter((order) => order.trangThai === "da_xac_nhan").reduce((sum, order) => sum + order.tongGiaTri, 0),
    [orders]
  );

  const platformRevenue = Math.round(completedValue * COMMISSION_RATE);
  const supplierBalance = completedValue - platformRevenue;

  const adminMetrics = [
    { label: "Nhà cung cấp đang hoạt động", value: activeSuppliers.toLocaleString("vi-VN"), accent: "text-emerald-500" },
    { label: "Khách mua đang hoạt động", value: activeBuyers.toLocaleString("vi-VN"), accent: "text-indigo-500" },
    { label: "Người dùng mới (7 ngày)", value: newUsersThisWeek.toLocaleString("vi-VN"), accent: "text-orange-500" },
    { label: "Đơn hàng đang xử lý", value: orders.length.toLocaleString("vi-VN"), accent: "text-teal-500" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-orange-500">Bảng điều khiển</p>
          <h1 className="text-3xl font-semibold text-slate-900">Tổng quan nền tảng</h1>
        </div>
        <StatusBadge label={loading ? "Đang đồng bộ" : "Realtime"} variant={loading ? "warning" : "info"} />
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {adminMetrics.map((metric) => (
          <div key={metric.label} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">{metric.label}</p>
            <p className={`mt-3 text-3xl font-bold ${metric.accent}`}>{metric.value}</p>
          </div>
        ))}
      </div>

      <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Tài chính sàn</p>
            <h2 className="text-2xl font-semibold text-slate-900">Dòng tiền marketplace</h2>
          </div>
          <StatusBadge label="Hoa hồng 5%" variant="neutral" />
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 text-emerald-900">
            <p className="text-xs font-semibold uppercase tracking-[0.3em]">Tổng giá trị giao dịch (GMV)</p>
            <p className="mt-3 text-3xl font-bold">
              {totalGMV.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
            </p>
            <p className="text-xs text-emerald-900/70">Bao gồm tất cả đơn đã tạo</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-slate-900">
            <p className="text-xs font-semibold uppercase tracking-[0.3em]">Doanh thu sàn (5%)</p>
            <p className="mt-3 text-3xl font-bold text-secondary">
              {platformRevenue.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
            </p>
            <p className="text-xs text-slate-500">Chỉ tính trên đơn đã hoàn tất</p>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-900">
            <p className="text-xs font-semibold uppercase tracking-[0.3em]">Số dư chờ thanh toán</p>
            <p className="mt-3 text-3xl font-bold">
              {supplierBalance.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
            </p>
            <p className="text-xs text-amber-800/80">Tạm giữ cho nhà cung cấp</p>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-slate-900">Nhật ký hệ thống</h2>
          <StatusBadge label="Audit" variant="info" />
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full border-collapse text-sm">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              <tr>
                <th className="px-6 py-3">Mã</th>
                <th className="px-6 py-3">Hành động</th>
                <th className="px-6 py-3">Thực hiện bởi</th>
                <th className="px-6 py-3">Thời gian</th>
              </tr>
            </thead>
            <tbody>
              {AUDIT_ROWS.map((row) => (
                <tr key={row.id} className="border-b border-slate-100 text-slate-700 even:bg-gray-50 last:border-0">
                  <td className="px-6 py-4 font-semibold text-slate-900">{row.id}</td>
                  <td className="px-6 py-4">{row.action}</td>
                  <td className="px-6 py-4">{row.actor}</td>
                  <td className="px-6 py-4">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboardHome;
