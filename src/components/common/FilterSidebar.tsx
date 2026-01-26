import { ProductCategory } from "../../services/mock/data";

export interface FilterSidebarState {
  minPrice?: number;
  maxPrice?: number;
  category?: ProductCategory | "tat_ca";
  brandId?: string;
}

interface FilterSidebarProps extends FilterSidebarState {
  categories: ProductCategory[];
  brands: { id: string; ten: string }[];
  onChange: (filters: Partial<FilterSidebarState>) => void;
  onReset: () => void;
}

const formatCurrency = (value?: number) => {
  if (!value && value !== 0) {
    return "";
  }
  return value.toString();
};

const FilterSidebar = ({
  minPrice,
  maxPrice,
  category,
  brandId,
  categories,
  brands,
  onChange,
  onReset,
}: FilterSidebarProps) => (
  <aside className="rounded-[28px] border border-white/10 bg-white/95 p-6 text-slate-900 shadow-lg shadow-slate-900/10">
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-secondary">Bộ lọc</p>
        <h2 className="text-xl font-semibold">Thu hẹp kết quả</h2>
      </div>
      <button type="button" onClick={onReset} className="text-sm font-semibold text-primary">
        Xóa lọc
      </button>
    </div>

    <div className="mt-8 space-y-6 text-sm">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">Khoảng giá (₫)</p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <input
            type="number"
            min={0}
            value={formatCurrency(minPrice)}
            placeholder="Từ"
            onChange={(event) => onChange({ minPrice: event.target.value ? Number(event.target.value) : undefined })}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          <input
            type="number"
            min={0}
            value={formatCurrency(maxPrice)}
            placeholder="Đến"
            onChange={(event) => onChange({ maxPrice: event.target.value ? Number(event.target.value) : undefined })}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">Danh mục</p>
        <select
          value={category || "tat_ca"}
          onChange={(event) =>
            onChange({ category: event.target.value === "tat_ca" ? "tat_ca" : (event.target.value as ProductCategory) })
          }
          className="mt-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/20"
        >
          <option value="tat_ca">Tất cả</option>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">Thương hiệu / Nhà cung cấp</p>
        <select
          value={brandId || "tat_ca"}
          onChange={(event) => onChange({ brandId: event.target.value === "tat_ca" ? undefined : event.target.value })}
          className="mt-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/20"
        >
          <option value="tat_ca">Tất cả</option>
          {brands.map((brand) => (
            <option key={brand.id} value={brand.id}>
              {brand.ten}
            </option>
          ))}
        </select>
      </div>
    </div>
  </aside>
);

export default FilterSidebar;
