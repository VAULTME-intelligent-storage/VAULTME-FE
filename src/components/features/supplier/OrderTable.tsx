import { useCallback, useEffect, useMemo, useState } from "react";
import Button from "../../common/Button";
import StatusBadge from "../../common/StatusBadge";
import { useAuth } from "../../../context/AuthContext";
import { getOrders, getSupplierProducts, updateOrderStatus, type MockOrder } from "../../../services/mock/api";
import type { Product } from "../../../services/mock/data";

const statusMeta: Record<MockOrder["trangThai"], { label: string; variant: Parameters<typeof StatusBadge>[0]["variant"] }> = {
  cho_xu_ly: { label: "Chờ xác nhận", variant: "warning" },
  da_xac_nhan: { label: "Đã xác nhận", variant: "info" },
  dang_giao: { label: "Đang giao", variant: "success" },
  da_huy: { label: "Đã hủy", variant: "danger" },
};

const OrderTable = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<MockOrder[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  const supplierId = user?.id;

  const refresh = useCallback(async () => {
    if (!supplierId) {
      return;
    }
    setLoading(true);
    try {
      const [orderData, productData] = await Promise.all([getOrders(), getSupplierProducts(supplierId)]);
      setOrders(orderData);
      setProducts(productData);
    } catch (error) {
      console.error("Không thể tải đơn hàng nhà cung cấp", error);
    } finally {
      setLoading(false);
    }
  }, [supplierId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const supplierProductIds = useMemo(() => new Set(products.map((product) => product.id)), [products]);

  const supplierOrders = useMemo(() => {
    return orders.filter((order) => order.hangMuc.some((item) => supplierProductIds.has(item.sanPhamId)));
  }, [orders, supplierProductIds]);

  const describeItems = (order: MockOrder) => {
    return order.hangMuc
      .filter((item) => supplierProductIds.has(item.sanPhamId))
      .map((item) => {
        const product = products.find((prod) => prod.id === item.sanPhamId);
        return `${product?.ten || item.sanPhamId} • ${item.soLuong}`;
      })
      .join(" | ");
  };

  const handleStatusChange = async (orderId: string, nextStatus: MockOrder["trangThai"]) => {
    try {
      setUpdating(orderId);
      await updateOrderStatus(orderId, nextStatus);
      refresh();
    } catch (error) {
      console.error("Không thể cập nhật trạng thái đơn hàng", error);
      alert("Không thể cập nhật trạng thái. Vui lòng thử lại.");
    } finally {
      setUpdating(null);
    }
  };

  if (!supplierId) {
    return (
      <div className="rounded-2xl border border-slate-100 bg-slate-50 p-8 text-center text-sm text-slate-600">
        Vui lòng đăng nhập bằng tài khoản nhà cung cấp để xem đơn hàng liên quan.
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-lg shadow-gray-200">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-orange-500">Đơn hàng</p>
          <h2 className="text-2xl font-semibold text-slate-900">Theo dõi tiến trình xử lý</h2>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-left text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-gray-500">
            <tr>
              <th className="px-5 py-4">Mã đơn</th>
              <th className="px-5 py-4">Ngày tạo</th>
              <th className="px-5 py-4">Hạng mục của bạn</th>
              <th className="px-5 py-4">Giá trị</th>
              <th className="px-5 py-4">Trạng thái</th>
              <th className="px-5 py-4">Hành động</th>
            </tr>
          </thead>
          <tbody className="text-slate-700">
            {loading ? (
              <tr>
                <td colSpan={6} className="px-5 py-6 text-center text-slate-500">
                  Đang tải danh sách đơn hàng...
                </td>
              </tr>
            ) : supplierOrders.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-6 text-center text-slate-500">
                  Chưa có đơn hàng nào chứa sản phẩm của bạn.
                </td>
              </tr>
            ) : (
              supplierOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-gray-100 transition hover:bg-gray-50 last:border-0"
                >
                  <td className="px-5 py-4 font-semibold text-slate-900">{order.id}</td>
                  <td className="px-5 py-4">
                    {new Date(order.taoLuc).toLocaleString("vi-VN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </td>
                  <td className="px-5 py-4 text-xs text-slate-500">{describeItems(order)}</td>
                  <td className="px-5 py-4 font-semibold text-primary">
                    {order.tongGiaTri.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge label={statusMeta[order.trangThai].label} variant={statusMeta[order.trangThai].variant} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-2">
                      <Button
                        type="button"
                        variant="secondary"
                        className="px-4 py-2"
                        disabled={order.trangThai !== "cho_xu_ly" || updating === order.id}
                        onClick={() => handleStatusChange(order.id, "da_xac_nhan")}
                      >
                        {updating === order.id ? "Đang cập nhật" : "Xác nhận"}
                      </Button>
                      <Button
                        type="button"
                        className="px-4 py-2"
                        disabled={order.trangThai !== "da_xac_nhan" || updating === order.id}
                        onClick={() => handleStatusChange(order.id, "dang_giao")}
                      >
                        Gửi hàng
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderTable;
