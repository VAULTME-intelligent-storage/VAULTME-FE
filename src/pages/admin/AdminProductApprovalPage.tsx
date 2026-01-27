import { useEffect, useMemo, useState } from "react";
import Button from "../../components/common/Button";
import StatusBadge from "../../components/common/StatusBadge";
import {
  approveProduct,
  getProducts,
  rejectProduct,
  type Product,
  type ProductStatus,
} from "../../services/mock/api";

const TABS: Array<{ id: ProductStatus; label: string; badge: "warning" | "success" | "danger" }> = [
  { id: "pending", label: "Chờ duyệt", badge: "warning" },
  { id: "active", label: "Đang hoạt động", badge: "success" },
  { id: "rejected", label: "Đã từ chối", badge: "danger" },
];

const statusLabel: Record<ProductStatus, { text: string; badge: "success" | "warning" | "danger" | "neutral" }> = {
  active: { text: "Đang hoạt động", badge: "success" },
  pending: { text: "Chờ duyệt", badge: "warning" },
  rejected: { text: "Đã từ chối", badge: "danger" },
};

const AdminProductApprovalPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<ProductStatus>("pending");
  const [submitting, setSubmitting] = useState<string | null>(null);
  const [error, setError] = useState<string | undefined>();

  const fetchProducts = async () => {
    setLoading(true);
    setError(undefined);
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError("Không thể tải danh sách sản phẩm.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleUpdateStatus = async (productId: string, action: "approve" | "reject") => {
    setSubmitting(productId + action);
    setError(undefined);
    try {
      const updated =
        action === "approve" ? await approveProduct(productId) : await rejectProduct(productId);
      if (updated) {
        setProducts((prev) => prev.map((product) => (product.id === updated.id ? updated : product)));
      }
    } catch (updateError) {
      setError("Không thể cập nhật trạng thái sản phẩm.");
    } finally {
      setSubmitting(null);
    }
  };

  const filteredProducts = useMemo(
    () => products.filter((product) => product.status === activeTab),
    [products, activeTab]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-primary">Kiểm duyệt sản phẩm</p>
          <h1 className="text-2xl font-semibold text-slate-900">Quản lý trạng thái niêm yết</h1>
        </div>
        <Button variant="outline" onClick={fetchProducts} disabled={loading}>
          Làm mới danh sách
        </Button>
      </div>

      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2 text-sm font-semibold text-slate-600">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 transition ${
              activeTab === tab.id ? "bg-primary text-white" : "hover:bg-slate-100"
            }`}
          >
            {tab.label}
            <StatusBadge label={`${products.filter((item) => item.status === tab.id).length}`} variant={tab.badge} />
          </button>
        ))}
      </div>

      {error && <p className="rounded-2xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-600">{error}</p>}

      <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full border-collapse text-sm text-slate-600">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
            <tr>
              <th className="px-5 py-4">Ảnh</th>
              <th className="px-5 py-4">Tên SP</th>
              <th className="px-5 py-4">Giá</th>
              <th className="px-5 py-4">Nhà cung cấp</th>
              <th className="px-5 py-4">Ngày đăng</th>
              <th className="px-5 py-4">Trạng thái</th>
              <th className="px-5 py-4">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="px-5 py-6 text-center text-slate-500">
                  Đang tải dữ liệu sản phẩm...
                </td>
              </tr>
            ) : filteredProducts.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-6 text-center text-slate-500">
                  Chưa có sản phẩm nào trong trạng thái này.
                </td>
              </tr>
            ) : (
              filteredProducts.map((product) => (
                <tr key={product.id} className="border-b border-slate-100 text-slate-700 even:bg-gray-50 last:border-0">
                  <td className="px-5 py-4">
                    <div className="h-16 w-20 overflow-hidden rounded-xl bg-slate-100">
                      <img src={product.hinhAnh} alt={product.ten} className="h-full w-full object-cover" />
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900">{product.ten}</p>
                    <p className="text-xs text-slate-500 line-clamp-2">{product.moTaNgan}</p>
                  </td>
                  <td className="px-5 py-4 font-semibold text-primary">
                    {product.giaVND.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
                  </td>
                  <td className="px-5 py-4">{product.nhaCungCapId}</td>
                  <td className="px-5 py-4">
                    {new Date(product.createdAt).toLocaleString("vi-VN", { dateStyle: "medium", timeStyle: "short" })}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge label={statusLabel[product.status].text} variant={statusLabel[product.status].badge} />
                  </td>
                  <td className="px-5 py-4">
                    {product.status === "pending" && (
                      <div className="flex flex-wrap gap-2">
                        <Button
                          type="button"
                          className="bg-emerald-500 hover:bg-emerald-600"
                          disabled={submitting === product.id + "approve"}
                          onClick={() => handleUpdateStatus(product.id, "approve")}
                        >
                          {submitting === product.id + "approve" ? "Đang duyệt" : "Duyệt"}
                        </Button>
                        <Button
                          type="button"
                          variant="secondary"
                          className="bg-rose-500 hover:bg-rose-600"
                          disabled={submitting === product.id + "reject"}
                          onClick={() => handleUpdateStatus(product.id, "reject")}
                        >
                          {submitting === product.id + "reject" ? "Đang xử lý" : "Từ chối"}
                        </Button>
                      </div>
                    )}
                    {product.status === "active" && (
                      <Button
                        type="button"
                        variant="outline"
                        className="text-rose-500"
                        disabled={submitting === product.id + "reject"}
                        onClick={() => handleUpdateStatus(product.id, "reject")}
                      >
                        {submitting === product.id + "reject" ? "Đang khóa" : "Khóa"}
                      </Button>
                    )}
                    {product.status === "rejected" && (
                      <span className="text-xs text-slate-500">Đã từ chối</span>
                    )}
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

export default AdminProductApprovalPage;
