import { Link } from "react-router-dom";
import FilterSidebar from "../components/common/FilterSidebar";
import ProductCard from "../components/common/ProductCard";
import useProductFilter from "../hooks/useProductFilter";

const ProductsPage = () => {
  const { filteredProducts, filters, categories, brands, loading, updateFilters, resetFilters } = useProductFilter();

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 text-white backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-secondary">Kho dữ liệu vật tư</p>
            <h1 className="mt-1 text-3xl font-semibold">Lọc sản phẩm theo nhu cầu công trình</h1>
            <p className="text-sm text-white/80">Sử dụng bộ lọc giá, danh mục, thương hiệu để tìm nhanh vật tư đạt chuẩn.</p>
          </div>
          <Link
            to="/my-account/rfq"
            className="rounded-full border border-white/30 px-5 py-2 text-sm font-semibold text-white transition hover:border-white"
          >
            Tạo RFQ từ danh sách này
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
            <p className="text-white/70">Sản phẩm phù hợp</p>
            <p className="text-2xl font-semibold text-white">{filteredProducts.length}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
            <p className="text-white/70">Danh mục khả dụng</p>
            <p className="text-2xl font-semibold text-white">{categories.length}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm">
            <p className="text-white/70">Nhà cung cấp mô phỏng</p>
            <p className="text-2xl font-semibold text-white">{brands.length}</p>
          </div>
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-[320px,1fr]">
        <FilterSidebar
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          category={filters.category}
          brandId={filters.brandId}
          categories={categories}
          brands={brands}
          onChange={updateFilters}
          onReset={resetFilters}
        />

        <div className="rounded-[32px] border border-white/10 bg-white/95 px-6 py-8 text-slate-900 shadow-lg shadow-slate-900/10 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-secondary">Danh sách sản phẩm</p>
              <h2 className="mt-1 text-3xl font-semibold text-slate-900">Chọn vật liệu phù hợp</h2>
            </div>
            <p className="text-sm text-slate-500">{filteredProducts.length} sản phẩm hiển thị từ cơ sở dữ liệu mô phỏng.</p>
          </div>

          {loading ? (
            <div className="mt-10 rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center text-slate-500">
              Đang tải dữ liệu sản phẩm...
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
