import { useEffect, useMemo, useState } from "react";
import StatusBadge from "../../components/common/StatusBadge";
import { getOrders, MockOrder } from "../../services/mock/api";

const COMMISSION_RATE = 0.05;

const AdminFinancePage = () => {
  const [orders, setOrders] = useState<MockOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const data = await getOrders();
        if (!isMounted) {
          return;
        }
        setOrders(data);
      } catch (error) {
        console.error("Không thể tải dữ liệu tài chính", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchOrders();
    return () => {
      isMounted = false;
    };
  }, []);

  const completedOrders = useMemo(
    () => orders.filter((order) => order.trangThai === "da_xac_nhan"),
    [orders]
  );

  const totalGMV = useMemo(() => orders.reduce((sum, order) => sum + order.tongGiaTri, 0), [orders]);
  const completedGMV = useMemo(
    () => completedOrders.reduce((sum, order) => sum + order.tongGiaTri, 0),
    [completedOrders]
  );
  const platformRevenue = Math.round(completedGMV * COMMISSION_RATE);
  const supplierBalance = completedGMV - platformRevenue;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-primary">Tài chính & Hoa hồng</p>
          <h1 className="text-2xl font-semibold text-slate-900">Bức tranh doanh thu</h1>
          <p className="text-sm text-slate-500">Dữ liệu dựa trên đơn hàng đã ghi nhận trong mock API.</p>
        </div>
        <StatusBadge label={loading ? "Đang tải" : "Đầy đủ"} variant={loading ? "warning" : "info"} />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">GMV toàn nền tảng</p>
          <p className="mt-3 text-3xl font-bold text-slate-900">
            {totalGMV.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
          </p>
          <p className="text-xs text-slate-500">Bao gồm tất cả đơn kể cả đang xử lý.</p>
        </div>
        <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-900">
          <p className="text-xs font-semibold uppercase tracking-[0.3em]">Doanh thu sàn (5%)</p>
          <p className="mt-3 text-3xl font-bold">
            {platformRevenue.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
          </p>
          <p className="text-xs text-emerald-900/70">Phát sinh từ đơn đã hoàn tất.</p>
        </div>
        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
          <p className="text-xs font-semibold uppercase tracking-[0.3em]">Số dư chờ thanh toán</p>
          <p className="mt-3 text-3xl font-bold">
            {supplierBalance.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
          </p>
          <p className="text-xs text-amber-800/80">GMV hoàn tất sau khi trừ phí sàn.</p>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold text-slate-900">Đơn hàng đã hoàn tất</h2>
          <p className="text-sm text-slate-500">{completedOrders.length} đơn tạo doanh thu</p>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full border-collapse text-sm text-slate-600">
            <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              <tr>
                <th className="px-5 py-4">Mã đơn</th>
                <th className="px-5 py-4">Ngày hoàn tất</th>
                <th className="px-5 py-4">Giá trị</th>
                <th className="px-5 py-4">Phí sàn (5%)</th>
                <th className="px-5 py-4">Thanh toán NCC</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-5 py-6 text-center text-slate-500">
                    Đang tải dữ liệu...
                  </td>
                </tr>
              ) : completedOrders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-6 text-center text-slate-500">
                    Chưa có đơn hoàn tất.
                  </td>
                </tr>
              ) : (
                completedOrders.map((order) => {
                  const fee = Math.round(order.tongGiaTri * COMMISSION_RATE);
                  const payout = order.tongGiaTri - fee;
                  return (
                    <tr key={order.id} className="border-b border-slate-100 even:bg-gray-50 last:border-0">
                      <td className="px-5 py-4 font-semibold text-slate-900">{order.id}</td>
                      <td className="px-5 py-4">
                        {new Date(order.taoLuc).toLocaleString("vi-VN", { dateStyle: "medium", timeStyle: "short" })}
                      </td>
                      <td className="px-5 py-4 font-semibold text-primary">
                        {order.tongGiaTri.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
                      </td>
                      <td className="px-5 py-4 text-rose-500">
                        {fee.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
                      </td>
                      <td className="px-5 py-4 text-emerald-600">
                        {payout.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminFinancePage;
