import { useCallback, useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import {
  CircleDollarSign,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Package,
  ShoppingBag,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Navigate, NavLink, Route, Routes } from "react-router-dom";
import StatusBadge from "../components/common/StatusBadge";
import { useAuth } from "../context/AuthContext";
import { getOrders, getRFQs, getSupplierProducts, MockOrder } from "../services/mock/api";
import { PRODUCTS } from "../services/mock/data";
import type { Product, RFQ, RFQStatus } from "../services/mock/data";
import ProductTable from "../components/features/supplier/ProductTable";
import OrderTable from "../components/features/supplier/OrderTable";
import RFQKanban from "../components/features/supplier/RFQKanban";

type RfqColumnId = "moi" | "da_bao_gia" | "dong";

type StatusBadgeVariant = "success" | "warning" | "info" | "danger" | "neutral";

const RFQ_COLUMNS: Array<{ id: RfqColumnId; label: string; badge: StatusBadgeVariant }> = [
  { id: "moi", label: "Mới", badge: "warning" },
  { id: "da_bao_gia", label: "Đã báo giá", badge: "info" },
  { id: "dong", label: "Chốt đơn", badge: "success" },
];

const NAV_LINKS: Array<{ to: string; label: string; icon: LucideIcon }> = [
  { to: "/supplier", label: "Dashboard", icon: LayoutDashboard },
  { to: "/supplier/rfq", label: "RFQ", icon: FileText },
  { to: "/supplier/products", label: "Sản phẩm", icon: Package },
  { to: "/supplier/orders", label: "Đơn hàng", icon: ShoppingBag },
];

const OVERVIEW_ORDER_STATUS_META: Record<
  MockOrder["trangThai"],
  { label: string; variant: StatusBadgeVariant }
> = {
  cho_xu_ly: { label: "Đang xử lý", variant: "warning" },
  da_xac_nhan: { label: "Hoàn thành", variant: "success" },
  dang_giao: { label: "Đang giao", variant: "info" },
  da_huy: { label: "Đã hủy", variant: "danger" },
};

const RFQ_STATUS_META: Record<RFQStatus, { label: string; variant: StatusBadgeVariant }> = {
  nhap: { label: "Bản nháp", variant: "neutral" },
  gui_di: { label: "Mới nhận", variant: "warning" },
  da_bao_gia: { label: "Đã báo giá", variant: "info" },
  dong: { label: "Đã chốt", variant: "success" },
};

interface OverviewProps {
  loading: boolean;
  monthlyRevenue: number;
  newOrdersCount: number;
  outOfStockCount: number;
  rfqBoardGroups: Record<RfqColumnId, RFQ[]>;
  recentOrders: MockOrder[];
  renderRFQCard: (rfq: RFQ) => JSX.Element;
}

const SupplierOverview = ({
  loading,
  monthlyRevenue,
  newOrdersCount,
  outOfStockCount,
  rfqBoardGroups,
  recentOrders,
  renderRFQCard,
}: OverviewProps) => {
  if (loading) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-10 text-center text-slate-500">
        Đang tải dữ liệu tổng quan...
      </div>
    );
  }

  const statCards = [
    {
      label: "Doanh thu tháng",
      value: monthlyRevenue.toLocaleString("vi-VN", { style: "currency", currency: "VND" }),
      helper: "Tổng giá trị đơn trong tháng hiện tại",
      icon: CircleDollarSign,
      iconColor: "text-primary",
      valueColor: "text-slate-900",
    },
    {
      label: "Đơn hàng mới",
      value: newOrdersCount.toLocaleString("vi-VN"),
      helper: "Đang chờ xác nhận",
      icon: ClipboardList,
      iconColor: "text-secondary",
      valueColor: "text-slate-900",
    },
    {
      label: "Sản phẩm hết hàng",
      value: outOfStockCount.toLocaleString("vi-VN"),
      helper: "Cần bổ sung tồn kho",
      icon: Package,
      iconColor: "text-rose-500",
      valueColor: "text-rose-500",
    },
  ];

  return (
    <div className="space-y-10">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-lg shadow-gray-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-400">{card.label}</p>
                  <p className={clsx("mt-3 text-3xl font-extrabold", card.valueColor)}>{card.value}</p>
                  <p className="mt-1 text-xs text-gray-500">{card.helper}</p>
                </div>
                <span className="rounded-2xl bg-gray-50 p-3">
                  <Icon className={clsx("h-6 w-6", card.iconColor)} aria-hidden="true" />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-slate-900">Bảng RFQ</h2>
          <p className="text-sm text-slate-500">Kanban tương tác nằm ở mục RFQ riêng.</p>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {RFQ_COLUMNS.map((column) => (
            <div key={column.id} className="rounded-3xl border border-gray-100 bg-gray-50 p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">{column.label}</h3>
                <StatusBadge label={`${rfqBoardGroups[column.id].length} RFQ`} variant={column.badge} />
              </div>
              <div className="mt-4 space-y-4">
                {rfqBoardGroups[column.id].length === 0 ? (
                  <p className="rounded-2xl border border-dashed border-gray-200 bg-white p-6 text-center text-sm text-slate-500">
                    Chưa có RFQ nào trong cột này.
                  </p>
                ) : (
                  rfqBoardGroups[column.id].map(renderRFQCard)
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-gray-100 bg-white p-8 shadow-lg shadow-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-slate-900">Đơn hàng gần đây</h2>
          <p className="text-sm text-slate-500">Liên kết trực tiếp từ RFQ đã báo giá.</p>
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full border-collapse text-sm">
            <thead className="bg-gray-50 text-left text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-gray-500">
              <tr>
                <th className="px-6 py-4">Mã đơn</th>
                <th className="px-6 py-4">Thời gian</th>
                <th className="px-6 py-4">Giá trị</th>
                <th className="px-6 py-4">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-6 text-center text-slate-500">
                    Chưa có đơn hàng cho nhà cung cấp này.
                  </td>
                </tr>
              ) : (
                recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-gray-100 transition hover:bg-gray-50 even:bg-gray-50 last:border-none"
                  >
                    <td className="px-6 py-4 font-semibold text-slate-900">{order.id}</td>
                    <td className="px-6 py-4">
                      {new Date(order.taoLuc).toLocaleString("vi-VN", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </td>
                    <td className="px-6 py-4 font-semibold text-primary">
                      {order.tongGiaTri.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge
                        label={OVERVIEW_ORDER_STATUS_META[order.trangThai].label}
                        variant={OVERVIEW_ORDER_STATUS_META[order.trangThai].variant}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

const SupplierDashboardPage = () => {
  const { user, role } = useAuth();
  const [rfqs, setRfqs] = useState<RFQ[]>([]);
  const [orders, setOrders] = useState<MockOrder[]>([]);
  const [supplierProducts, setSupplierProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      if (!user || role !== "supplier") {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const [rfqData, orderData, productData] = await Promise.all([
          getRFQs(),
          getOrders(),
          getSupplierProducts(user.id),
        ]);
        if (!isMounted) {
          return;
        }
        setRfqs(rfqData);
        setOrders(orderData);
        setSupplierProducts(productData);
      } catch (error) {
        console.error("Không thể tải dữ liệu supplier", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();
    return () => {
      isMounted = false;
    };
  }, [role, user]);

  const productSupplierMap = useMemo(() => {
    const baseMap = PRODUCTS.reduce<Record<string, string>>((acc, product) => {
      acc[product.id] = product.nhaCungCapId;
      return acc;
    }, {});
    supplierProducts.forEach((product) => {
      baseMap[product.id] = product.nhaCungCapId;
    });
    return baseMap;
  }, [supplierProducts]);

  const supplierRFQs = useMemo(() => {
    if (!user || role !== "supplier") {
      return [] as RFQ[];
    }
    return rfqs.filter((rfq) => rfq.nhaCungCapMoi.includes(user.id));
  }, [rfqs, role, user]);

  const rfqBoardGroups = useMemo(() => {
    return {
      moi: supplierRFQs.filter((rfq) => rfq.trangThai === "gui_di" || rfq.trangThai === "nhap"),
      da_bao_gia: supplierRFQs.filter((rfq) => rfq.trangThai === "da_bao_gia"),
      dong: supplierRFQs.filter((rfq) => rfq.trangThai === "dong"),
    } satisfies Record<RfqColumnId, RFQ[]>;
  }, [supplierRFQs]);

  const relevantOrders = useMemo(() => {
    if (!user || role !== "supplier") {
      return [] as MockOrder[];
    }
    return orders.filter((order) =>
      order.hangMuc.some((line) => productSupplierMap[line.sanPhamId] === user.id)
    );
  }, [orders, productSupplierMap, role, user]);

  const monthlyRevenue = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    return relevantOrders.reduce((sum, order) => {
      const orderDate = new Date(order.taoLuc);
      if (orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear) {
        return sum + order.tongGiaTri;
      }
      return sum;
    }, 0);
  }, [relevantOrders]);

  const newOrdersCount = useMemo(
    () => relevantOrders.filter((order) => order.trangThai === "cho_xu_ly").length,
    [relevantOrders]
  );

  const outOfStockCount = useMemo(
    () => supplierProducts.filter((product) => product.tonKho <= 0).length,
    [supplierProducts]
  );

  const recentOrders = useMemo(() => relevantOrders.slice(0, 6), [relevantOrders]);

  const renderRFQCard = useCallback((rfq: RFQ) => {
    return (
      <div key={rfq.id} className="rounded-2xl border border-slate-200 bg-white p-4 text-sm shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <p className="font-semibold text-slate-900">{rfq.id}</p>
          <StatusBadge
            label={RFQ_STATUS_META[rfq.trangThai].label}
            variant={RFQ_STATUS_META[rfq.trangThai].variant}
          />
        </div>
        <p className="mt-2 text-slate-600">Hạn nhận báo giá: {new Date(rfq.hanBaoGia).toLocaleDateString("vi-VN")}</p>
        <p className="text-xs text-slate-500">
          Ngân sách tạm tính: {rfq.nganSachTamTinh.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
        </p>
      </div>
    );
  }, []);

  if (!user || role !== "supplier") {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex flex-col gap-8 lg:flex-row">
      <aside className="w-full max-w-xs rounded-3xl bg-gradient-to-b from-slate-950 via-slate-900 to-slate-900 p-6 text-white shadow-2xl shadow-slate-900/20">
        <p className="text-xs uppercase tracking-[0.4em] text-primary/80">Trung tâm nhà cung cấp</p>
        <h1 className="mt-3 text-2xl font-semibold">Quản lý kinh doanh</h1>
        <nav className="mt-8 space-y-2">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  clsx(
                    "group flex items-center gap-3 rounded-2xl border-l-4 px-4 py-3 text-sm font-semibold transition",
                    isActive
                      ? "border-primary bg-white/10 text-white shadow-lg shadow-primary/20"
                      : "border-transparent text-gray-300 hover:border-white/20 hover:bg-white/5"
                  )
                }
                end={link.to === "/supplier"}
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                {link.label}
              </NavLink>
            );
          })}
        </nav>
      </aside>

      <div className="flex-1">
        <Routes>
          <Route
            index
            element={
              <SupplierOverview
                loading={loading}
                monthlyRevenue={monthlyRevenue}
                newOrdersCount={newOrdersCount}
                outOfStockCount={outOfStockCount}
                rfqBoardGroups={rfqBoardGroups}
                recentOrders={recentOrders}
                renderRFQCard={renderRFQCard}
              />
            }
          />
          <Route path="rfq" element={<RFQKanban />} />
          <Route path="products" element={<ProductTable />} />
          <Route path="orders" element={<OrderTable />} />
          <Route path="*" element={<Navigate to="/supplier" replace />} />
        </Routes>
      </div>
    </div>
  );
};

export default SupplierDashboardPage;
