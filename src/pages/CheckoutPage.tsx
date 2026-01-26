import { FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/mock/api";

interface CheckoutFormState {
  name: string;
  phone: string;
  address: string;
  note: string;
}

const initialState: CheckoutFormState = {
  name: "",
  phone: "",
  address: "",
  note: "",
};

const CheckoutPage = () => {
  const { user } = useAuth();
  const { items, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState<CheckoutFormState>(initialState);
  const [error, setError] = useState<string | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!user) {
      return;
    }

    setForm((prev) => ({
      ...prev,
      name: prev.name || user.hoTen,
      phone: prev.phone || user.dienThoai,
      address: prev.address || user.diaChi,
    }));
  }, [user]);

  const formatCurrency = (value: number) => value.toLocaleString("vi-VN", { style: "currency", currency: "VND" });

  const handleChange = (field: keyof CheckoutFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const canSubmit = Boolean(form.name.trim() && form.phone.trim() && form.address.trim()) && items.length > 0;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!canSubmit) {
      setError("Vui lòng điền đủ thông tin giao hàng và đảm bảo giỏ hàng có sản phẩm.");
      return;
    }

    setIsSubmitting(true);
    setError(undefined);

    try {
      await createOrder({
        nguoiMuaId: user?.id ?? "khach-vang-lai",
        diaDiemGiao: form.address,
        ghiChu: form.note || undefined,
        hangMuc: items.map((item) => ({
          sanPhamId: item.id,
          soLuong: item.soLuong,
          donGia: item.giaVND,
        })),
      });

      clearCart();
      navigate("/my-account", { replace: true, state: { orderStatus: "success" } });
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Không thể tạo đơn hàng, vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 text-white">
        <p className="text-xs uppercase tracking-[0.4em] text-secondary">Thanh toán</p>
        <h1 className="mt-2 text-3xl font-semibold">Xác nhận thông tin giao hàng</h1>
        <p className="text-sm text-white/70">Điền địa chỉ, số liên hệ và ghi chú để đội vận hành hỗ trợ chính xác.</p>
      </section>

      {items.length === 0 ? (
        <div className="rounded-[32px] border border-dashed border-white/20 bg-white/5 p-10 text-center text-white/80">
          <p>Chưa có sản phẩm nào trong giỏ hàng.</p>
          <Button className="mt-4" onClick={() => navigate("/products")}>
            Quay lại mua sắm
          </Button>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr]">
          <form onSubmit={handleSubmit} className="space-y-5 rounded-[32px] border border-white/10 bg-white/95 p-8 text-slate-900 shadow-xl shadow-slate-900/10">
            <Input label="Họ tên người nhận" value={form.name} onChange={(event) => handleChange("name", event.target.value)} required />
            <Input label="Số điện thoại" value={form.phone} onChange={(event) => handleChange("phone", event.target.value)} required />
            <Input
              label="Địa chỉ giao hàng"
              value={form.address}
              onChange={(event) => handleChange("address", event.target.value)}
              helperText="Bao gồm số nhà, đường, quận/huyện và tỉnh/thành"
              required
            />
            <Input
              label="Ghi chú bổ sung"
              value={form.note}
              onChange={(event) => handleChange("note", event.target.value)}
              placeholder="Ví dụ: Yêu cầu nâng hạ bằng cẩu 5 tấn"
            />

            {error && <p className="text-sm text-rose-500">{error}</p>}

            <Button type="submit" disabled={!canSubmit || isSubmitting}>
              {isSubmitting ? "Đang đặt hàng..." : "Đặt hàng"}
            </Button>
          </form>

          <aside className="space-y-4 rounded-[32px] border border-white/10 bg-white/95 p-8 text-slate-900 shadow-xl shadow-slate-900/10">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-secondary">Tóm tắt đơn hàng</p>
              <h2 className="mt-2 text-2xl font-semibold">{items.length} sản phẩm</h2>
            </div>

            <div className="space-y-4 divide-y divide-slate-100">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-4">
                  <div>
                    <p className="font-semibold text-slate-900">{item.ten}</p>
                    <p className="text-xs text-slate-500">
                      {item.soLuong} × {item.donVi}
                    </p>
                  </div>
                  <p className="font-semibold text-primary">{formatCurrency(item.giaVND * item.soLuong)}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
              <div className="flex items-center justify-between font-semibold text-slate-900">
                <span>Tổng thanh toán</span>
                <span className="text-xl text-primary">{formatCurrency(cartTotal)}</span>
              </div>
              <p className="mt-2 text-xs text-slate-500">Giá đã bao gồm VAT dự kiến và chưa bao gồm phí vận chuyển.</p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;
