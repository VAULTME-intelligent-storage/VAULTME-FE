import StatusBadge from "../components/common/StatusBadge";

const ADMIN_METRICS = [
  { label: "Nhà cung cấp đang hoạt động", value: "128", accent: "text-emerald-500" },
  { label: "RFQ tuần này", value: "42", accent: "text-orange-500" },
  { label: "Người dùng mới", value: "65", accent: "text-teal-500" },
  { label: "Tỷ lệ SLA", value: "97%", accent: "text-indigo-500" },
];

const AUDIT_ROWS = [
  { id: "AUD-1024", action: "Cập nhật vai trò supplier", actor: "Vũ Minh Quân", time: "25/01/2026 10:22" },
  { id: "AUD-1025", action: "Khóa tài khoản buyer", actor: "Nguyễn Thị Mai", time: "25/01/2026 08:17" },
  { id: "AUD-1026", action: "Duyệt RFQ VIP", actor: "Phạm Hoàng", time: "24/01/2026 21:10" },
];

const AdminDashboardPage = () => {
  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-orange-500">Trung tâm điều hành</p>
          <h1 className="text-3xl font-semibold text-slate-900">Bảng điều khiển quản trị</h1>
        </div>
        <p className="text-sm text-slate-500">Theo dõi sức khỏe nền tảng và các hoạt động phê duyệt quan trọng.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ADMIN_METRICS.map((metric) => (
          <div key={metric.label} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">{metric.label}</p>
            <p className={`mt-3 text-3xl font-bold ${metric.accent}`}>{metric.value}</p>
          </div>
        ))}
      </div>

      <section className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-slate-900">Nhật ký hệ thống</h2>
          <StatusBadge label="An toàn hệ thống" variant="info" />
        </div>
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100 text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-6 py-3">Mã</th>
                <th className="px-6 py-3">Hành động</th>
                <th className="px-6 py-3">Thực hiện bởi</th>
                <th className="px-6 py-3">Thời gian</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {AUDIT_ROWS.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-semibold text-slate-900">{row.id}</td>
                  <td className="px-6 py-4">{row.action}</td>
                  <td className="px-6 py-4">{row.actor}</td>
                  <td className="px-6 py-4">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboardPage;
