import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import Button from "../../common/Button";
import Input from "../../common/Input";
import { useAuth } from "../../../context/AuthContext";
import {
  addProduct,
  deleteProduct,
  getSupplierProducts,
  type CreateProductPayload,
} from "../../../services/mock/api";
import type { Product, ProductCategory } from "../../../services/mock/data";

const CATEGORY_OPTIONS: ProductCategory[] = ["Xi măng", "Thép", "Sơn", "Gạch", "Cát", "Phụ trợ"];

interface ProductFormState {
  ten: string;
  giaVND: string;
  danhMuc: ProductCategory;
  tonKho: string;
  moTaNgan: string;
}

const initialForm: ProductFormState = {
  ten: "",
  giaVND: "",
  danhMuc: CATEGORY_OPTIONS[0],
  tonKho: "",
  moTaNgan: "",
};

const ProductTable = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<ProductFormState>(initialForm);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const supplierId = user?.id;

  const refreshProducts = useCallback(async () => {
    if (!supplierId) {
      return;
    }
    setLoading(true);
    try {
      const data = await getSupplierProducts(supplierId);
      setProducts(data);
    } catch (refreshError) {
      console.error("Không thể tải sản phẩm nhà cung cấp", refreshError);
    } finally {
      setLoading(false);
    }
  }, [supplierId]);

  useEffect(() => {
    refreshProducts();
  }, [refreshProducts]);

  const handleDelete = async (productId: string) => {
    const confirmed = window.confirm("Bạn có chắc muốn xóa sản phẩm này?");
    if (!confirmed) {
      return;
    }
    await deleteProduct(productId);
    refreshProducts();
  };

  const handleEditMock = (product: Product) => {
    alert(`Chế độ mô phỏng: chỉnh sửa ${product.ten} sẽ có trong bản chính thức.`);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supplierId) {
      setError("Chỉ tài khoản nhà cung cấp mới có thể thêm sản phẩm.");
      return;
    }

    const payload: CreateProductPayload = {
      ten: form.ten.trim(),
      danhMuc: form.danhMuc,
      giaVND: Number(form.giaVND),
      donVi: "đơn vị",
      tonKho: Number(form.tonKho),
      nhaCungCapId: supplierId,
      moTaNgan: form.moTaNgan,
    };

    if (!payload.ten || !payload.giaVND || !payload.tonKho) {
      setError("Vui lòng điền đủ tên, giá và tồn kho.");
      return;
    }

    try {
      setSaving(true);
      await addProduct(payload);
      setForm(initialForm);
      setShowForm(false);
      refreshProducts();
    } catch (submitError) {
      setError((submitError as Error).message || "Không thể thêm sản phẩm mới.");
    } finally {
      setSaving(false);
    }
  };

  const totalSkus = useMemo(() => products.length, [products]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-orange-500">Kho hàng</p>
          <h2 className="text-2xl font-semibold text-slate-900">{totalSkus} sản phẩm đang niêm yết</h2>
        </div>
        <Button onClick={() => setShowForm(true)}>Thêm sản phẩm mới</Button>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-gray-100 bg-white shadow-lg shadow-gray-200">
        <table className="min-w-full border-collapse text-sm">
          <thead className="bg-gray-50 text-left text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-gray-500">
            <tr>
              <th className="px-5 py-4">Hình ảnh</th>
              <th className="px-5 py-4">Tên sản phẩm</th>
              <th className="px-5 py-4">Giá</th>
              <th className="px-5 py-4">Tồn kho</th>
              <th className="px-5 py-4">Danh mục</th>
              <th className="px-5 py-4">Thao tác</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {loading ? (
              <tr>
                <td colSpan={6} className="px-5 py-6 text-center text-slate-500">
                  Đang tải danh sách sản phẩm...
                </td>
              </tr>
            ) : products.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-6 text-center text-slate-500">
                  Bạn chưa có sản phẩm nào. Hãy thêm sản phẩm đầu tiên.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-gray-100 transition hover:bg-gray-50 even:bg-gray-50 last:border-0"
                >
                  <td className="px-5 py-4">
                    <div className="h-16 w-24 overflow-hidden rounded-2xl bg-slate-100">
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
                  <td className="px-5 py-4 font-semibold text-slate-900">{product.tonKho.toLocaleString("vi-VN")}</td>
                  <td className="px-5 py-4">
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                      {product.danhMuc}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => handleEditMock(product)}
                        className="text-sm font-semibold text-slate-500 transition hover:text-secondary"
                      >
                        Sửa
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(product.id)}
                        className="text-sm font-semibold text-rose-500 hover:text-rose-600"
                      >
                        Xóa
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4">
          <div className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-teal-500">Thêm sản phẩm</p>
                <h3 className="text-2xl font-semibold text-slate-900">Nhập thông tin vật tư</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-500"
              >
                Đóng
              </button>
            </div>

            <form className="mt-6 grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
              <Input
                label="Tên sản phẩm"
                value={form.ten}
                onChange={(event) => setForm((prev) => ({ ...prev, ten: event.target.value }))}
                required
              />
              <Input
                label="Giá niêm yết (₫)"
                type="number"
                min="0"
                value={form.giaVND}
                onChange={(event) => setForm((prev) => ({ ...prev, giaVND: event.target.value }))}
                required
              />
              <label className="text-sm font-semibold text-slate-700">
                Danh mục
                <select
                  value={form.danhMuc}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, danhMuc: event.target.value as ProductCategory }))
                  }
                  className="mt-2 w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-normal text-gray-900 shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/30"
                >
                  {CATEGORY_OPTIONS.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>
              <Input
                label="Tồn kho (đơn vị)"
                type="number"
                min="0"
                value={form.tonKho}
                onChange={(event) => setForm((prev) => ({ ...prev, tonKho: event.target.value }))}
                required
              />
              <label className="sm:col-span-2 text-sm font-semibold text-slate-700">
                Mô tả ngắn
                <textarea
                  value={form.moTaNgan}
                  onChange={(event) => setForm((prev) => ({ ...prev, moTaNgan: event.target.value }))}
                  rows={3}
                  className="mt-2 w-full rounded-lg border border-gray-200 px-4 py-3 text-sm font-normal text-gray-900 shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/30"
                  placeholder="Nêu điểm mạnh hoặc chứng chỉ của sản phẩm"
                />
              </label>

              {error && <p className="sm:col-span-2 text-sm text-rose-500">{error}</p>}

              <div className="sm:col-span-2 flex gap-3">
                <Button type="submit" disabled={saving}>
                  {saving ? "Đang lưu..." : "Lưu sản phẩm"}
                </Button>
                <Button type="button" variant="secondary" onClick={() => setShowForm(false)}>
                  Hủy
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductTable;
