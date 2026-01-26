import { useEffect, useMemo, useState } from "react";
import { getProducts, getUsers } from "../services/mock/api";
import type { Product, ProductCategory, UserRole } from "../services/mock/data";

interface FilterState {
  minPrice?: number;
  maxPrice?: number;
  category?: ProductCategory | "tat_ca";
  brandId?: string;
}

interface BrandOption {
  id: string;
  ten: string;
}

interface UseProductFilterResult {
  loading: boolean;
  products: Product[];
  filteredProducts: Product[];
  categories: ProductCategory[];
  brands: BrandOption[];
  filters: FilterState;
  updateFilters: (next: Partial<FilterState>) => void;
  resetFilters: () => void;
}

const defaultFilters: FilterState = {
  category: "tat_ca",
};

const useProductFilter = (): UseProductFilterResult => {
  const [products, setProducts] = useState<Product[]>([]);
  const [supplierUsers, setSupplierUsers] = useState<Record<string, string>>({});
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const [productData, supplierData] = await Promise.all([
          getProducts(),
          getUsers("nha_cung_cap" as UserRole),
        ]);

        if (!isMounted) {
          return;
        }

        setProducts(productData);
        const supplierMap = supplierData.reduce<Record<string, string>>((acc, supplier) => {
          acc[supplier.id] = supplier.congTy || supplier.hoTen;
          return acc;
        }, {});
        setSupplierUsers(supplierMap);
      } catch (error) {
        console.error("Không thể tải dữ liệu lọc sản phẩm", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();
    return () => {
      isMounted = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = new Set<ProductCategory>();
    products.forEach((product) => unique.add(product.danhMuc));
    return Array.from(unique.values());
  }, [products]);

  const brands = useMemo(() => {
    const unique = Array.from(new Set(products.map((product) => product.nhaCungCapId)));
    return unique.map((brandId) => ({
      id: brandId,
      ten: supplierUsers[brandId] || `Nhà cung cấp ${brandId}`,
    }));
  }, [products, supplierUsers]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchCategory =
        !filters.category || filters.category === "tat_ca" || product.danhMuc === filters.category;

      const matchBrand = !filters.brandId || product.nhaCungCapId === filters.brandId;

      const matchMinPrice = filters.minPrice ? product.giaVND >= filters.minPrice : true;
      const matchMaxPrice = filters.maxPrice ? product.giaVND <= filters.maxPrice : true;

      return matchCategory && matchBrand && matchMinPrice && matchMaxPrice;
    });
  }, [products, filters]);

  const updateFilters = (next: Partial<FilterState>) => {
    setFilters((current) => ({ ...current, ...next }));
  };

  const resetFilters = () => setFilters(defaultFilters);

  return {
    loading,
    products,
    filteredProducts,
    categories,
    brands,
    filters,
    updateFilters,
    resetFilters,
  };
};

export default useProductFilter;
