import { FormEvent, useEffect, useMemo, useState } from "react";
import Button from "../../common/Button";
import Input from "../../common/Input";
import StatusBadge from "../../common/StatusBadge";
import { useAuth } from "../../../context/AuthContext";
import { getRFQs, submitRFQBid } from "../../../services/mock/api";
import type { RFQ, RFQStatus } from "../../../services/mock/data";

const COLUMNS = [
  { id: "new", label: "Mới nhận", accent: "border-amber-200 bg-amber-50" },
  { id: "quoted", label: "Đã báo giá", accent: "border-sky-200 bg-sky-50" },
  { id: "won", label: "Thành công", accent: "border-emerald-200 bg-emerald-50" },
  { id: "lost", label: "Thất bại", accent: "border-rose-200 bg-rose-50" },
] as const;

type ColumnId = (typeof COLUMNS)[number]["id"];

type StageMeta = Record<ColumnId, RFQ[]>;

const rfqStatusLabel: Record<RFQStatus, { label: string; variant: "neutral" | "warning" | "info" | "success" }> = {
  nhap: { label: "Bản nháp", variant: "neutral" },
  gui_di: { label: "Mới nhận", variant: "warning" },
  da_bao_gia: { label: "Đã báo giá", variant: "info" },
  dong: { label: "Đã chốt", variant: "success" },
};

const RFQKanban = () => {
  const { user, role } = useAuth();
  const [rfqs, setRfqs] = useState<RFQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRFQ, setSelectedRFQ] = useState<RFQ | null>(null);
  const [bidPrice, setBidPrice] = useState("");
  const [bidNote, setBidNote] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchRFQs = async () => {
      if (!user || role !== "supplier") {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const data = await getRFQs();
        if (isMounted) {
          setRfqs(data);
        }
      } catch (error) {
        console.error("Không thể tải RFQ", error);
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
  }, [role, user]);

  const supplierRFQs = useMemo(() => {
    if (!user || role !== "supplier") {
      return [] as RFQ[];
    }
    return rfqs.filter((rfq) => rfq.nhaCungCapMoi.includes(user.id));
  }, [rfqs, role, user]);

  const stageGroups = useMemo(() => {
    const groups: StageMeta = {
      new: [],
      quoted: [],
      won: [],
      lost: [],
    };

    const supplierId = user?.id;

    supplierRFQs.forEach((rfq) => {
      const hasBid = rfq.baoGiaTuNhaCungCap?.some((quote) => quote.nhaCungCapId === supplierId);
      let column: ColumnId = "new";

      if (rfq.trangThai === "dong") {
        column = hasBid ? "won" : "lost";
      } else if (hasBid) {
        column = "quoted";
      }

      if (!hasBid && (rfq.trangThai === "da_bao_gia" || rfq.trangThai === "nhap")) {
        column = "new";
      }

      groups[column].push(rfq);
    });

    return groups;
  }, [supplierRFQs, user?.id]);

  const openModal = (rfq: RFQ) => {
    if (!user) {
      return;
    }
    setSelectedRFQ(rfq);
    const existingBid = rfq.baoGiaTuNhaCungCap?.find((quote) => quote.nhaCungCapId === user.id);
    setBidPrice(existingBid ? String(existingBid.giaThau) : "");
    setBidNote(existingBid?.ghiChu || "");
    setFormError(null);
  };

  const closeModal = () => {
    setSelectedRFQ(null);
    setBidPrice("");
    setBidNote("");
    setFormError(null);
  };

  const handleSubmitBid = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedRFQ || !user) {
      return;
    }
    const priceNumber = Number(bidPrice);
    if (!priceNumber || priceNumber <= 0) {
      setFormError("Vui lòng nhập giá thầu hợp lệ.");
      return;
    }

    setSubmitting(true);
    setFormError(null);
    try {
      const updated = await submitRFQBid({
        rfqId: selectedRFQ.id,
        nhaCungCapId: user.id,
        giaThau: priceNumber,
        ghiChu: bidNote,
      });

      if (updated) {
        setRfqs((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
        setSelectedRFQ(updated);
      }
    } catch (error) {
      console.error("Không thể gửi báo giá", error);
      setFormError("Không gửi được báo giá. Thử lại sau ít phút.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!user || role !== "supplier") {
    return (
      <div className="rounded-3xl border border-slate-100 bg-white p-10 text-center text-slate-600">
        Vui lòng đăng nhập bằng tài khoản nhà cung cấp để truy cập bảng RFQ.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-orange-500">RFQ Pro Board</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Điều phối RFQ theo trạng thái</h1>
          <p className="mt-2 text-sm text-slate-500">Chạm vào thẻ để xem chi tiết và gửi giá thầu nhanh.</p>
        </div>
      </div>

      {loading ? (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-10 text-center text-slate-500">
          Đang tải RFQ được mời...
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-4">
          {COLUMNS.map((column) => (
            <div key={column.id} className={`rounded-3xl border bg-white p-4 shadow-sm ${column.accent}`}>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">{column.label}</h2>
                <span className="text-sm font-semibold text-slate-500">{stageGroups[column.id].length}</span>
              </div>
              <div className="mt-4 space-y-4">
                {stageGroups[column.id].length === 0 ? (
                  <p className="rounded-2xl border border-dashed border-slate-200 bg-white/80 p-4 text-center text-xs text-slate-500">
                    Chưa có RFQ ở cột này.
                  </p>
                ) : (
                  stageGroups[column.id].map((rfq) => (
                    <button
                      key={rfq.id}
                      type="button"
                      onClick={() => openModal(rfq)}
                      className="w-full rounded-2xl border border-white/40 bg-white p-4 text-left shadow transition hover:-translate-y-0.5 hover:border-orange-200"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-slate-900">{rfq.id}</p>
                        <StatusBadge
                          label={rfqStatusLabel[rfq.trangThai].label}
                          variant={rfqStatusLabel[rfq.trangThai].variant}
                        />
                      </div>
                      <p className="mt-2 text-sm text-slate-600">
                        Ngân sách: {rfq.nganSachTamTinh.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
                      </p>
                      <p className="text-xs text-slate-500">
                        Hạn báo giá {new Date(rfq.hanBaoGia).toLocaleDateString("vi-VN")}
                      </p>
                    </button>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedRFQ && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 px-4 py-8">
          <div className="w-full max-w-3xl rounded-3xl bg-white p-8 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-orange-500">Chi tiết RFQ</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-900">{selectedRFQ.id}</h2>
                <p className="mt-1 text-sm text-slate-500">Gửi báo giá để giữ liên hệ với nhà mua.</p>
              </div>
              <button type="button" className="text-slate-400 transition hover:text-slate-600" onClick={closeModal}>
                Đóng
              </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-600">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Hạn</p>
                <p className="text-base font-semibold text-slate-900">
                  {new Date(selectedRFQ.hanBaoGia).toLocaleString("vi-VN", { dateStyle: "medium", timeStyle: "short" })}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.3em] text-slate-400">Ngân sách</p>
                <p className="text-base font-semibold text-orange-500">
                  {selectedRFQ.nganSachTamTinh.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-600">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Địa điểm giao</p>
                <p className="text-base font-semibold text-slate-900">{selectedRFQ.diaDiemGiao}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.3em] text-slate-400">Tiến độ</p>
                <p className="text-base font-semibold text-slate-900">{selectedRFQ.mucTieuTienDo}</p>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-slate-100 p-4">
              <p className="text-sm font-semibold text-slate-900">Hạng mục yêu cầu</p>
              <ul className="mt-2 space-y-2 text-sm text-slate-600">
                {selectedRFQ.hangMuc.map((item, index) => (
                  <li key={`${selectedRFQ.id}-line-${index}`}>• {item.soLuong} {item.donVi} - {item.sanPhamId}</li>
                ))}
              </ul>
            </div>

            <form className="mt-6 space-y-4" onSubmit={handleSubmitBid}>
              <Input
                label="Giá thầu đề xuất (VND)"
                type="number"
                min="0"
                value={bidPrice}
                onChange={(event) => setBidPrice(event.target.value)}
                required
              />
              <label className="flex flex-col gap-1 text-sm font-semibold text-slate-700">
                Ghi chú gửi nhà mua
                <textarea
                  className="min-h-[120px] rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-normal text-slate-900 shadow-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-200"
                  value={bidNote}
                  onChange={(event) => setBidNote(event.target.value)}
                  placeholder="Điều khoản giao hàng, ưu đãi, thời hạn báo giá..."
                />
              </label>
              {formError && <p className="text-sm text-rose-500">{formError}</p>}
              <div className="flex flex-wrap items-center justify-end gap-3">
                <Button type="button" variant="secondary" onClick={closeModal}>
                  Hủy
                </Button>
                <Button type="submit" disabled={submitting}>
                  {submitting ? "Đang gửi giá thầu..." : "Gửi báo giá"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default RFQKanban;
