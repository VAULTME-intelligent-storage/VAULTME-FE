import BuyerLayout from "../components/layout/BuyerLayout";
import Button from "../components/common/Button";
import StatusBadge from "../components/common/StatusBadge";

interface Project {
  id: string;
  name: string;
  location: string;
  investor: string;
  segment: string;
  progress: number;
  status: "Chuẩn bị" | "Đang thi công" | "Hoàn thành";
  budget: string;
  updatedAt: string;
}

const PROJECTS: Project[] = [
  {
    id: "prj-district7",
    name: "Nhà phố liên kế Q.7",
    location: "Đường Nguyễn Văn Linh, Quận 7",
    investor: "Nguyễn Văn Thầu",
    segment: "Dân dụng",
    progress: 62,
    status: "Đang thi công",
    budget: "18 tỷ",
    updatedAt: "Cập nhật 24/01/2026",
  },
  {
    id: "prj-lan-anh",
    name: "Biệt thự Lan Anh",
    location: "KĐT Thủ Thiêm, TP.Thủ Đức",
    investor: "Lan Anh Holdings",
    segment: "Cao cấp",
    progress: 85,
    status: "Đang thi công",
    budget: "42 tỷ",
    updatedAt: "Cập nhật 22/01/2026",
  },
  {
    id: "prj-ninh-thuan",
    name: "Resort ven biển Ninh Thuận",
    location: "Vĩnh Hy, Ninh Thuận",
    investor: "VietSun",
    segment: "Du lịch nghỉ dưỡng",
    progress: 100,
    status: "Hoàn thành",
    budget: "96 tỷ",
    updatedAt: "Cập nhật 15/01/2026",
  },
];

const statusVariant: Record<Project["status"], "info" | "warning" | "success"> = {
  "Chuẩn bị": "info",
  "Đang thi công": "warning",
  "Hoàn thành": "success",
};

const MyProjectsPage = () => {
  return (
    <BuyerLayout
      title="Dự án của tôi"
      description="Quản lý tiến độ công trình, cập nhật ngân sách và phân quyền đội thi công."
      actions={<Button>Thêm dự án mới</Button>}
    >
      <div className="grid gap-4">
        {PROJECTS.map((project) => (
          <article key={project.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-primary">{project.segment}</p>
                <h2 className="mt-2 text-xl font-semibold text-slate-900">{project.name}</h2>
                <p className="text-sm text-slate-500">{project.location}</p>
                <p className="text-sm text-slate-500">Chủ đầu tư: {project.investor}</p>
              </div>
              <StatusBadge label={project.status} variant={statusVariant[project.status]} />
            </div>

            <div className="mt-6 grid gap-4 text-sm text-slate-600 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Ngân sách</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">{project.budget}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Tiến độ</p>
                <div className="mt-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-secondary"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
                <p className="mt-1 text-sm font-semibold text-secondary">{project.progress}%</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Cập nhật</p>
                <p className="mt-1 font-semibold text-slate-900">{project.updatedAt}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </BuyerLayout>
  );
};

export default MyProjectsPage;
