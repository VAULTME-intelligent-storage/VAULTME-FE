import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import BuyerLayout from "../components/layout/BuyerLayout";
import StatusBadge from "../components/common/StatusBadge";
import { useAuth } from "../context/AuthContext";
import { getOrders, MockOrder } from "../services/mock/api";

const statusDisplay: Record<MockOrder["trangThai"], { label: string; variant: "success" | "warning" | "info" | "danger" | "neutral" }> = {
  cho_xu_ly: { label: "Đang xử lý", variant: "warning" },
  da_xac_nhan: { label: "Đã xác nhận", variant: "success" },
  dang_giao: { label: "Đang giao", variant: "info" },
  da_huy: { label: "Đã hủy", variant: "danger" },
};

const MyOrdersPage = () => {
  const { user, role } = useAuth();
  const [orders, setOrders] = useState<MockOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    let isMounted = true;

    const fetchOrders = async () => {
      if (!user || role !== "buyer") {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(undefined);
      try {
        const data = await getOrders();
        if (isMounted) {
          setOrders(data);
        }
      } catch (fetchError) {
        if (isMounted) {
          setError("Không thể tải danh sách đơn hàng. Vui lòng thử lại sau.");
        }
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
  }, [role, user]);

  const filteredOrders = useMemo(() => {
    if (!user || role !== "buyer") {
      return [];
    }
    return orders.filter((order) => order.nguoiMuaId === user.id); // Lọc theo người mua hiện tại
  }, [orders, role, user]);

  const renderContent = () => {
    if (!user || role !== "buyer") {
      return (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Vui lòng đăng nhập bằng tài khoản người mua để xem lịch sử đơn hàng.
        </div>
      );
    }

    if (loading) {
      return (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Đang tải dữ liệu đơn hàng...
        </div>
      );
    }

    if (error) {
      return (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 p-6 text-center text-sm text-rose-600">
          {error}
        </div>
      );
    }

    if (filteredOrders.length === 0) {
      return (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Chưa có đơn hàng nào được ghi nhận. Bạn có thể tạo RFQ hoặc đặt hàng từ marketplace.
        </div>
      );
    }

    return (
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-100 text-sm text-slate-600">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-6 py-4">Mã đơn</th>
              <th className="px-6 py-4">Ngày đặt</th>
              <th className="px-6 py-4">Tổng tiền</th>
              <th className="px-6 py-4">Trạng thái</th>
              <th className="px-6 py-4">Hành động</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredOrders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 font-semibold text-slate-900">{order.id}</td>
                <td className="px-6 py-4">
                  {new Date(order.taoLuc).toLocaleString("vi-VN", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </td>
                <td className="px-6 py-4 font-semibold text-primary">
                  {order.tongGiaTri.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
                </td>
                <td className="px-6 py-4">
                  <StatusBadge
                    label={statusDisplay[order.trangThai].label}
                    variant={statusDisplay[order.trangThai].variant}
                  />
                </td>
                <td className="px-6 py-4">
                  <Link
                    to={`/my-account/orders/${order.id}`}
                    className="text-sm font-semibold text-secondary transition hover:text-secondary/80"
                  >
                    Xem chi tiết
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <BuyerLayout
      title="Lịch sử đơn hàng"
      description="Theo dõi toàn bộ đơn hàng và cập nhật trạng thái giao nhận theo thời gian thực."
    >
      {renderContent()}
    </BuyerLayout>
  );
};

export default MyOrdersPage;
