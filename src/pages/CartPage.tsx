import { Link, useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import { useCart } from "../context/CartContext";

const CartPage = () => {
  const { items, cartTotal, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();

  const formatCurrency = (value: number) => value.toLocaleString("vi-VN", { style: "currency", currency: "VND" });

  const handleQuantityChange = (id: string, value: number) => {
    if (!Number.isFinite(value) || value <= 0) {
      return;
    }
    updateQuantity(id, value);
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-secondary">Giỏ hàng</p>
            <h1 className="mt-1 text-3xl font-semibold">Vật tư đã chọn</h1>
          </div>
          <p className="text-sm text-white/70">Quản lý vật liệu và chuẩn bị bước thanh toán.</p>
        </div>
      </section>

      {items.length === 0 ? (
        <div className="rounded-[32px] border border-dashed border-white/20 bg-white/5 p-10 text-center text-white/80">
          <p>Giỏ hàng của bạn đang trống.</p>
          <Button className="mt-4" onClick={() => navigate("/products")}>
            Khám phá sản phẩm
          </Button>
        </div>
      ) : (
        <div className="rounded-[32px] border border-white/10 bg-white/95 p-6 text-slate-900 shadow-xl shadow-slate-900/10">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100 text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">Hình ảnh</th>
                  <th className="px-4 py-3">Sản phẩm</th>
                  <th className="px-4 py-3">Đơn giá</th>
                  <th className="px-4 py-3">Số lượng</th>
                  <th className="px-4 py-3">Tạm tính</th>
                  <th className="px-4 py-3" aria-label="actions" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <div className="h-20 w-28 overflow-hidden rounded-2xl bg-slate-100">
                        {item.hinhAnh ? (
                          <img src={item.hinhAnh} alt={item.ten} className="h-full w-full object-cover" />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">Không có ảnh</div>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-900">{item.ten}</p>
                      <p className="text-xs text-slate-500">Đơn vị: {item.donVi}</p>
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-900">{formatCurrency(item.giaVND)}</td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        min={1}
                        value={item.soLuong}
                        onChange={(event) => handleQuantityChange(item.id, Number(event.target.value))}
                        className="w-24 rounded-2xl border border-slate-200 px-3 py-2 text-center text-sm font-semibold text-slate-900 focus:border-secondary focus:ring-2 focus:ring-secondary/30"
                      />
                    </td>
                    <td className="px-4 py-3 font-semibold text-primary">
                      {formatCurrency(item.giaVND * item.soLuong)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-sm font-semibold text-rose-500 hover:text-rose-600"
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
            <p className="text-sm text-slate-500">
              Tiếp tục mua sắm tại <Link to="/products" className="text-secondary hover:text-primary">Danh mục sản phẩm</Link>.
            </p>
            <div className="text-right">
              <p className="text-sm text-slate-500">Tổng tiền</p>
              <p className="text-3xl font-bold text-slate-900">{formatCurrency(cartTotal)}</p>
              <Button className="mt-4" onClick={() => navigate("/checkout")}>
                Tiến hành thanh toán
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
