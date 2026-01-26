import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { getProductById } from "../services/mock/api";
import type { Product } from "../services/mock/data";

interface ProductDetailPageProps {
  productId: string;
}

const ProductDetailPage = ({ productId }: ProductDetailPageProps) => {
  const { role } = useAuth();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | undefined>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | undefined>();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchProduct = async () => {
      setLoading(true);
      setError(undefined);
      try {
        const data = await getProductById(productId);
        if (!isMounted) {
          return;
        }
        if (!data) {
          setError("Không tìm thấy sản phẩm trong kho mô phỏng.");
        } else {
          setProduct(data);
        }
      } catch (fetchError) {
        if (isMounted) {
          setError("Không thể tải chi tiết sản phẩm.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProduct();
    return () => {
      isMounted = false;
    };
  }, [productId]);

  const handleAddToCart = () => {
    if (!product) {
      return;
    }
    addItem({
      id: product.id,
      ten: product.ten,
      donVi: product.donVi,
      giaVND: product.giaVND,
      hinhAnh: product.hinhAnh,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  if (loading) {
    return (
      <div className="rounded-[32px] border border-dashed border-white/20 bg-white/5 p-10 text-center text-white/80">
        Đang tải chi tiết sản phẩm...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="rounded-[32px] border border-white/10 bg-white/5 p-10 text-center text-white/80">
        {error || "Không có dữ liệu hiển thị."}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="rounded-[32px] border border-white/10 bg-white/95 p-8 text-slate-900 shadow-lg shadow-slate-900/10">
          <div className="aspect-video w-full overflow-hidden rounded-3xl bg-slate-100">
            <img src={product.hinhAnh} alt={product.ten} className="h-full w-full object-cover" />
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-xs text-slate-600">
            <span className="rounded-full bg-secondary/10 px-4 py-2 font-semibold text-secondary">{product.danhMuc}</span>
            <span className="rounded-full bg-slate-100 px-4 py-2 font-semibold">Đơn vị: {product.donVi}</span>
            <span className="rounded-full bg-slate-100 px-4 py-2 font-semibold">Tồn kho: {product.tonKho.toLocaleString("vi-VN")}</span>
            <span className="rounded-full bg-slate-100 px-4 py-2 font-semibold">Mã: {product.id}</span>
          </div>
          <p className="mt-6 text-base text-slate-600">{product.moTaNgan}</p>

          <div className="mt-8 rounded-3xl border border-slate-100 bg-slate-50 p-6">
            <h3 className="text-lg font-semibold text-slate-900">Thông số nổi bật</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {product.thongSo.map((spec) => (
                <li key={spec} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-secondary" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="rounded-[32px] border border-white/10 bg-white/95 p-8 text-slate-900 shadow-lg shadow-slate-900/10">
          <p className="text-xs uppercase tracking-[0.4em] text-secondary">Bảng giá mô phỏng</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900">{product.ten}</h1>
          <p className="mt-2 text-sm text-slate-500">Giá hiển thị đã bao gồm VAT dự kiến.</p>
          <p className="mt-6 text-4xl font-bold text-primary">
            {product.giaVND.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
          </p>

          <div className="mt-8 flex flex-col gap-3 text-sm">
            <button
              type="button"
              onClick={handleAddToCart}
              className="rounded-full bg-primary px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-primary-dark"
            >
              {added ? "Đã thêm vào giỏ" : "Thêm vào giỏ hàng"}
            </button>
            {role === "buyer" && (
              <button
                type="button"
                className="rounded-full border border-secondary/40 px-6 py-3 font-semibold text-secondary transition hover:border-secondary"
              >
                Yêu cầu báo giá chuyên sâu
              </button>
            )}
            <button
              type="button"
              className="rounded-full border border-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:border-primary hover:text-primary"
            >
              Tải spec PDF
            </button>
          </div>

          <div className="mt-8 rounded-3xl border border-slate-100 bg-slate-50 p-6 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">Cam kết chất lượng</p>
            <ul className="mt-4 space-y-2">
              <li>• Nguồn gốc rõ ràng, kiểm tra CO/CQ từng lô.</li>
              <li>• Hỗ trợ giao hàng đồng bộ nhiều tỉnh thành.</li>
              <li>• Tư vấn kỹ thuật miễn phí trong giờ hành chính.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ProductDetailPage;
