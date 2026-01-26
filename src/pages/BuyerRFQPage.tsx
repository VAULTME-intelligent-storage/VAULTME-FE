import { FormEvent, useEffect, useMemo, useState } from "react";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import StatusBadge from "../components/common/StatusBadge";
import { useAuth } from "../context/AuthContext";
import { createRFQ, getRFQs } from "../services/mock/api";
import { ProductCategory, PRODUCTS, RFQ, RFQStatus } from "../services/mock/data";

type RFQStatusLabel = "Bản nháp" | "Mới gửi" | "Đã báo giá" | "Đã chốt";

type StatusVariant = "neutral" | "warning" | "info" | "success";

const CATEGORY_OPTIONS: ProductCategory[] = ["Xi măng", "Thép", "Sơn", "Gạch", "Cát", "Phụ trợ"];

const PRODUCT_NAME_MAP = PRODUCTS.reduce<Record<string, string>>((acc, product) => {
  acc[product.id] = product.ten;
  return acc;
}, {});

const statusMeta: Record<RFQStatus, { label: RFQStatusLabel; variant: StatusVariant }> = {
  nhap: { label: "Bản nháp", variant: "neutral" },
  gui_di: { label: "Mới gửi", variant: "warning" },
  da_bao_gia: { label: "Đã báo giá", variant: "info" },
  dong: { label: "Đã chốt", variant: "success" },
};

const defaultDeadline = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

type FormState = {
  category: ProductCategory;
  quantity: string;
  unit: string;
  specs: string;
  deadline: string;
  location: string;
  budget: string;
};

const initialFormState: FormState = {
  category: CATEGORY_OPTIONS[0],
  quantity: "",
  unit: "",
  specs: "",
  deadline: defaultDeadline,
  location: "",
  budget: "",
};

const BuyerRFQPage = () => {
  const { user, role } = useAuth();
  const [rfqs, setRfqs] = useState<RFQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [openForm, setOpenForm] = useState(false);
  const [formState, setFormState] = useState<FormState>(initialFormState);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user && !formState.location) {
      setFormState((prev) => ({ ...prev, location: user.diaChi }));
    }
  }, [user, formState.location]);

  useEffect(() => {
    let isMounted = true;
    const fetchRFQs = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const data = await getRFQs({ nguoiTaoId: user.id });
        if (isMounted) {
          setRfqs(data);
        }
      } catch (error) {
        console.error("Không thể tải RFQ cá nhân", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchRFQs();
    return () => {
      isMounted = false;
    };
  }, [user]);

  const rfqCountByStatus = useMemo(() => {
    return rfqs.reduce(
      (acc, item) => {
        acc[item.trangThai] = (acc[item.trangThai] || 0) + 1;
        return acc;
      },
      {} as Record<RFQStatus, number>
    );
  }, [rfqs]);

  const resetForm = () => {
    setFormState({ ...initialFormState, location: user?.diaChi || "" });
    setFormError(null);
  };

  const closeForm = () => {
    resetForm();
    setOpenForm(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) {
      return;
    }

    const quantity = Number(formState.quantity);
    const budget = Number(formState.budget || 0);
    if (!formState.deadline || Number.isNaN(quantity) || quantity <= 0) {
      setFormError("Vui lòng nhập số lượng hợp lệ và hạn chót.");
      return;
    }

    const referenceProduct = PRODUCTS.find((item) => item.danhMuc === formState.category) || PRODUCTS[0];
    if (!referenceProduct) {
      setFormError("Không tìm thấy sản phẩm tham chiếu cho danh mục này.");
      return;
    }

    setSubmitting(true);
    setFormError(null);
    try {
      const newRFQ = await createRFQ({
        nguoiTaoId: user.id,
        diaDiemGiao: formState.location || user.diaChi,
        hanBaoGia: new Date(formState.deadline).toISOString(),
        mucTieuTienDo: `Hoàn tất thương lượng trước ${new Date(formState.deadline).toLocaleDateString("vi-VN")}`,
        nganSachTamTinh: budget > 0 ? budget : referenceProduct.giaVND * quantity,
        hangMuc: [
          {
            sanPhamId: referenceProduct.id,
            soLuong: quantity,
            donVi: formState.unit || referenceProduct.donVi,
            ghiChu: formState.specs,
          },
        ],
        ghiChuChung: formState.specs,
        nhaCungCapMoi: [],
      });
      setRfqs((prev) => [newRFQ, ...prev]);
      setOpenForm(false);
      resetForm();
    } catch (error) {
      console.error("Không thể tạo RFQ", error);
      setFormError("Gặp lỗi khi gửi yêu cầu. Vui lòng thử lại sau.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!user || role !== "buyer") {
    return (
      <div className="rounded-[32px] border border-white/10 bg-white/5 p-10 text-center text-white/80">
        Vui lòng đăng nhập bằng tài khoản nhà mua để quản lý RFQ.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 text-white">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-secondary">B2B Pro RFQ</p>
            <h1 className="mt-2 text-3xl font-semibold">Trung tâm yêu cầu báo giá</h1>
            <p className="mt-2 text-sm text-white/70">
              Theo dõi tiến độ RFQ khối lượng lớn và kích hoạt luồng làm việc chuyên nghiệp với nhà cung cấp.
            </p>
          </div>
          <Button onClick={() => setOpenForm(true)}>Tạo yêu cầu báo giá mới</Button>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(statusMeta).map(([statusKey, meta]) => {
          const typedStatus = statusKey as RFQStatus;
          return (
            <div key={statusKey} className="rounded-3xl border border-white/10 bg-white/95 p-5 text-slate-900 shadow-lg shadow-slate-900/10">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-700">{meta.label}</p>
                <StatusBadge label={meta.label} variant={meta.variant} />
              </div>
              <p className="mt-4 text-3xl font-bold text-slate-900">{rfqCountByStatus[typedStatus] || 0}</p>
              <p className="text-xs uppercase tracking-widest text-slate-400">RFQ</p>
            </div>
          );
        })}
      </div>

      <section className="rounded-[32px] border border-white/10 bg-white/95 p-6 text-slate-900 shadow-xl shadow-slate-900/10">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-slate-900">Yêu cầu của bạn</h2>
          <p className="text-sm text-slate-500">{rfqs.length} RFQ đã tạo</p>
        </div>
        <div className="mt-6 space-y-4">
          {loading ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
              Đang tải danh sách RFQ...
            </div>
          ) : rfqs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
              Bạn chưa có RFQ nào. Hãy bắt đầu bằng cách tạo yêu cầu đầu tiên.
            </div>
          ) : (
            rfqs.map((rfq) => (
              <div key={rfq.id} className="rounded-2xl border border-slate-200 p-5 transition hover:border-primary/60 hover:shadow-lg">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Mã RFQ</p>
                    <p className="text-xl font-semibold text-slate-900">{rfq.id}</p>
                  </div>
                  <StatusBadge
                    label={statusMeta[rfq.trangThai]?.label || "Đang cập nhật"}
                    variant={statusMeta[rfq.trangThai]?.variant || "neutral"}
                  />
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-400">Danh mục chính</p>
                    <p className="text-sm font-semibold text-slate-900">
                      {PRODUCT_NAME_MAP[rfq.hangMuc[0]?.sanPhamId || ""] || "Đang cập nhật"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-400">Hạn báo giá</p>
                    <p className="text-sm font-semibold text-slate-900">
                      {new Date(rfq.hanBaoGia).toLocaleDateString("vi-VN")}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-400">Ngân sách tạm tính</p>
                    <p className="text-sm font-semibold text-orange-500">
                      {rfq.nganSachTamTinh.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-400">Nhà cung cấp mời</p>
                    <p className="text-sm font-semibold text-slate-900">{rfq.nhaCungCapMoi.length} đối tác</p>
                  </div>
                </div>
                {rfq.baoGiaTuNhaCungCap && rfq.baoGiaTuNhaCungCap.length > 0 && (
                  <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                    <p className="font-semibold text-slate-800">{rfq.baoGiaTuNhaCungCap.length} báo giá đã nhận</p>
                    <ul className="mt-2 space-y-1 text-xs text-slate-500">
                      {rfq.baoGiaTuNhaCungCap.slice(0, 3).map((quote) => (
                        <li key={`${rfq.id}-${quote.nhaCungCapId}`}>
                          • {quote.nhaCungCapId} gửi {quote.giaThau.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </section>

      {openForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 px-4 py-8">
          <div className="w-full max-w-2xl rounded-3xl bg-white/95 p-8 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-orange-500">RFQ mới</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-900">Mô tả nhu cầu mua sắm</h2>
                <p className="mt-2 text-sm text-slate-500">Thông tin giúp đội ngũ nhà cung cấp phản hồi chính xác hơn.</p>
              </div>
              <button type="button" className="text-slate-400 transition hover:text-slate-600" onClick={closeForm}>
                Đóng
              </button>
            </div>

            <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
                  Danh mục vật tư
                  <select
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal text-slate-900 shadow-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-200"
                    value={formState.category}
                    onChange={(event) => setFormState((prev) => ({ ...prev, category: event.target.value as ProductCategory }))}
                  >
                    {CATEGORY_OPTIONS.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </label>
                <Input
                  label="Số lượng dự kiến"
                  type="number"
                  min="1"
                  value={formState.quantity}
                  onChange={(event) => setFormState((prev) => ({ ...prev, quantity: event.target.value }))}
                  placeholder="Ví dụ: 500"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Đơn vị tính"
                  value={formState.unit}
                  onChange={(event) => setFormState((prev) => ({ ...prev, unit: event.target.value }))}
                  placeholder="bao, tấn, m3..."
                />
                <Input
                  label="Ngân sách tạm tính (VND)"
                  type="number"
                  min="0"
                  value={formState.budget}
                  onChange={(event) => setFormState((prev) => ({ ...prev, budget: event.target.value }))}
                  placeholder="Nhập số ước tính"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Địa điểm giao nhận"
                  value={formState.location}
                  onChange={(event) => setFormState((prev) => ({ ...prev, location: event.target.value }))}
                  placeholder="Kho, công trường..."
                  required
                />
                <Input
                  label="Hạn nhận báo giá"
                  type="date"
                  value={formState.deadline}
                  onChange={(event) => setFormState((prev) => ({ ...prev, deadline: event.target.value }))}
                  required
                />
              </div>

              <label className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
                Mô tả chi tiết / tiêu chuẩn kỹ thuật
                <textarea
                  className="min-h-[120px] rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal text-slate-900 shadow-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-200"
                  value={formState.specs}
                  onChange={(event) => setFormState((prev) => ({ ...prev, specs: event.target.value }))}
                  placeholder="Ví dụ: yêu cầu chứng chỉ CO/CQ, tiêu chuẩn chịu lực..."
                />
              </label>

              {formError && <p className="text-sm text-rose-500">{formError}</p>}

              <div className="flex flex-wrap items-center justify-end gap-3">
                <Button type="button" variant="secondary" onClick={closeForm}>
                  Hủy
                </Button>
                <Button type="submit" disabled={submitting}>
                  {submitting ? "Đang gửi..." : "Gửi yêu cầu"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BuyerRFQPage;
