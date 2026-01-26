import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import StatusBadge from "../components/common/StatusBadge";
import { useAuth } from "../context/AuthContext";
import { getOrders, MockOrder } from "../services/mock/api";

const DASHBOARD_TABS = [
  { id: "orders", label: "Đơn hàng của tôi" },
  { id: "projects", label: "Dự án của tôi" },
];

const PROJECT_ROWS = [
  {
    id: "prj-riverfront",
    name: "KĐT Riverfront",
    manager: "Lê Hoàng Hà",
    progress: "68%",
    status: "Đang xử lý",
    deadline: "10/03/2026",
  },
  {
    id: "prj-long-hau",
    name: "Nhà xưởng Long Hậu",
    manager: "Trần Anh Khoa",
    progress: "45%",
    status: "Đang xử lý",
    deadline: "28/02/2026",
  },
  {
    id: "prj-son-tien",
    name: "Khách sạn Sơn Tiên",
    manager: "Phạm Bảo Châu",
    progress: "100%",
    status: "Hoàn thành",
    deadline: "30/12/2025",
  },
];

const statusVariantMap: Record<MockOrder["trangThai"], "success" | "warning" | "info"> = {
  cho_xu_ly: "warning",
  da_xac_nhan: "success",
  dang_giao: "info",
  da_huy: "info",
};

const statusLabelMap: Record<MockOrder["trangThai"], string> = {
  cho_xu_ly: "Đang xử lý",
  da_xac_nhan: "Hoàn thành",
  dang_giao: "Đang giao",
  da_huy: "Đã hủy",
};

const BuyerDashboardPage = () => {
  const { user, role } = useAuth();
  const [activeTab, setActiveTab] = useState(DASHBOARD_TABS[0].id);
  const [orders, setOrders] = useState<MockOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    const fetchOrders = async () => {
      if (!user) {
        setLoadingOrders(false);
        return;
      }
      setLoadingOrders(true);
      try {
        const data = await getOrders();
        if (isMounted) {
          setOrders(data);
        }
      } catch (error) {
        console.error("Không thể tải danh sách đơn hàng", error);
      } finally {
        if (isMounted) {
          setLoadingOrders(false);
        }
      }
    };

    fetchOrders();
    return () => {
      isMounted = false;
    };
  }, [user]);

  const filteredOrders = useMemo(() => {
    if (!user || role !== "buyer") {
      return [];
    }
    return orders.filter((order) => order.nguoiMuaId === user.id);
  }, [orders, role, user]);

  const renderOrdersTable = () => {
    if (!user || role !== "buyer") {
      return (
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 text-center text-sm text-white/80">
          Vui lòng đăng nhập tài khoản người mua để xem đơn hàng cá nhân.
        </div>
      );
    }

    if (loadingOrders) {
      return (
        <div className="rounded-[28px] border border-dashed border-white/20 bg-white/5 p-8 text-center text-white/80">
          Đang tải đơn hàng mô phỏng...
        </div>
      );
    }

    return (
      <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/95 text-slate-900 shadow-xl shadow-slate-900/10">
        <table className="min-w-full divide-y divide-slate-100 text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-6 py-4">Mã đơn</th>
              <th className="px-6 py-4">Ngày tạo</th>
              <th className="px-6 py-4">Giá trị</th>
              <th className="px-6 py-4">Trạng thái</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-6 text-center text-slate-500">
                  Chưa có đơn hàng nào. Vui lòng tạo đơn hoặc yêu cầu báo giá.
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-semibold text-slate-900">{order.id}</td>
                  <td className="px-6 py-4">
                    {new Date(order.taoLuc).toLocaleString("vi-VN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </td>
                  <td className="px-6 py-4 font-semibold text-orange-500">
                    {order.tongGiaTri.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge label={statusLabelMap[order.trangThai]} variant={statusVariantMap[order.trangThai]} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    );
  };

  const renderProjectsTable = () => (
    <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/95 text-slate-900 shadow-xl shadow-slate-900/10">
      <table className="min-w-full divide-y divide-slate-100 text-sm">
        <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-6 py-4">Dự án</th>
            <th className="px-6 py-4">Quản lý</th>
            <th className="px-6 py-4">Tiến độ</th>
            <th className="px-6 py-4">Trạng thái</th>
            <th className="px-6 py-4">Hạn mục tiêu</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-slate-700">
          {PROJECT_ROWS.map((project) => (
            <tr key={project.id} className="hover:bg-slate-50">
              <td className="px-6 py-4 font-semibold text-slate-900">{project.name}</td>
              <td className="px-6 py-4">{project.manager}</td>
              <td className="px-6 py-4">{project.progress}</td>
              <td className="px-6 py-4">
                <StatusBadge
                  label={project.status}
                  variant={project.status === "Hoàn thành" ? "success" : "warning"}
                />
              </td>
              <td className="px-6 py-4">{project.deadline}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking_[0.4em] text-secondary">Tài khoản người mua</p>
            <h1 className="mt-1 text-3xl font-semibold">Trung tâm điều phối của bạn</h1>
          </div>
          <div className="flex flex-col items-end gap-2 text-right sm:flex-row sm:items-center sm:gap-4">
            <p className="text-sm text-white/70">Quản lý đơn hàng, dự án và RFQ tại cùng một nơi.</p>
            <Button variant="secondary" onClick={() => navigate("/my-account/rfq")}>
              Đến trung tâm RFQ
            </Button>
          </div>
        </div>
      </section>

      <div className="flex gap-3 overflow-x-auto rounded-full border border-white/10 bg-white/5 p-2 text-white">
        {DASHBOARD_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-full px-6 py-2 text-sm font-semibold transition ${
              activeTab === tab.id ? "bg-primary text-white" : "text-white/70 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "orders" ? renderOrdersTable() : renderProjectsTable()}
    </div>
  );
};

export default BuyerDashboardPage;
