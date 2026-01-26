import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import type { Product } from "../../services/mock/data";

interface ProductCardProps {
  product: Product;
  onViewDetail?: (productId: string) => void;
}

const ProductCard = ({ product, onViewDetail }: ProductCardProps) => {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(
      {
        id: product.id,
        ten: product.ten,
        donVi: product.donVi,
        giaVND: product.giaVND,
        hinhAnh: product.hinhAnh,
      },
      1
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="flex flex-col rounded-[28px] border border-white/10 bg-white/95 p-6 text-slate-900 shadow-lg shadow-slate-900/10 transition hover:-translate-y-1 hover:shadow-2xl">
      <div className="relative w-full overflow-hidden rounded-2xl bg-slate-100">
        <div className="relative w-full pt-[65%]">
          <img src={product.hinhAnh} alt={product.ten} className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-secondary shadow">
          {product.danhMuc}
        </span>
      </div>

      <h3 className="mt-5 text-lg font-semibold text-slate-900">{product.ten}</h3>
      <p className="mt-2 line-clamp-2 text-sm text-slate-500">{product.moTaNgan}</p>

      <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
        <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">{product.donVi}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1">Tồn kho: {product.tonKho.toLocaleString("vi-VN")}</span>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-2xl font-bold text-primary">
          {product.giaVND.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
        </span>
        <span className="text-xs uppercase tracking-[0.3em] text-slate-400">Giá mô phỏng</span>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={handleAddToCart}
          className="flex-1 rounded-2xl bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dark"
        >
          {added ? "Đã thêm" : "Thêm vào giỏ"}
        </button>
        <Link
          to={`/products/${product.id}`}
          onClick={() => onViewDetail?.(product.id)}
          className="rounded-2xl border border-slate-200 px-4 py-2 text-center text-sm font-semibold text-slate-700 transition hover:border-primary hover:text-primary"
        >
          Xem chi tiết
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
