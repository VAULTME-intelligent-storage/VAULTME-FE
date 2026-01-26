import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import MaterialShowcase from "../components/three/MaterialShowcase";
import { getProducts } from "../services/mock/api";
import type { Product } from "../services/mock/data";

const CATEGORY_CARDS = [
  { icon: "🧱", label: "Kết cấu", desc: "Xi măng, thép, bê tông" },
  { icon: "🎨", label: "Hoàn thiện", desc: "Sơn, gạch ốp lát" },
  { icon: "🏗️", label: "Hạ tầng", desc: "Cọc, móng, nền" },
  { icon: "⚙️", label: "M&E", desc: "Ống gió, thiết bị" },
  { icon: "🌱", label: "Xanh bền vững", desc: "VLXD thân thiện" },
  { icon: "📦", label: "Đặt hàng nhanh", desc: "RFQ & đấu thầu" },
];

const FEATURE_LIMIT = 6;
const COST_PER_SQM = 4_500_000;

const PROCESS_STEPS = [
  {
    title: "Chuẩn hóa nhu cầu",
    desc: "Kéo thả danh mục, số lượng, tiêu chuẩn kỹ thuật trong 5 phút.",
    badge: "Bước 01",
  },
  {
    title: "Đấu giá minh bạch",
    desc: "Gửi RFQ đến 10 nhà cung cấp đạt chuẩn ISO cùng lúc.",
    badge: "Bước 02",
  },
  {
    title: "Điều phối giao nhận",
    desc: "Ghép tuyến vận tải, kiểm định CO/CQ và theo dõi tồn kho.",
    badge: "Bước 03",
  },
];

const NEWS = [
  { headline: "Thêm 12 nhà cung cấp thép đạt chứng nhận ISO 9001.", date: "20/01/2026" },
  { headline: "Ra mắt trục RFQ liên tỉnh cho dự án hạ tầng quy mô lớn.", date: "18/01/2026" },
  { headline: "Tính năng theo dõi tồn kho real-time đang thử nghiệm.", date: "15/01/2026" },
];

const TIMELINE = [
  "Tạo RFQ hoặc chọn gói vật liệu mẫu.",
  "Hệ thống đề xuất nhà cung cấp & SLA giao hàng.",
  "So sánh báo giá, phát hành PO và theo dõi thanh toán.",
];

const HomePage = () => {
  const [heroSearch, setHeroSearch] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [estimateArea, setEstimateArea] = useState("150");

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      setLoadingProducts(true);
      try {
        const data = await getProducts();
        if (isMounted) {
          setProducts(data.slice(0, FEATURE_LIMIT));
        }
      } catch (error) {
        if (isMounted) {
          setProducts([]);
        }
      } finally {
        if (isMounted) {
          setLoadingProducts(false);
        }
      }
    };

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  const estimatedCost = useMemo(() => {
    const parsed = Number(estimateArea);
    if (!Number.isFinite(parsed) || parsed <= 0) {
      return 0;
    }
    return parsed * COST_PER_SQM;
  }, [estimateArea]);

  return (
    <div className="space-y-16">
      <section className="grid gap-12 rounded-[36px] border border-white/20 bg-white/95 px-6 py-12 text-slate-900 shadow-2xl shadow-slate-900/10 lg:grid-cols-[1.3fr,0.7fr] lg:px-12">
        <div className="flex flex-col justify-center space-y-6">
          <p className="text-xs uppercase tracking-[0.5em] text-primary">Marketplace vật liệu xây dựng</p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-slate-900 md:text-5xl">
            Kết nối nhà mua & nhà cung cấp bằng dữ liệu minh bạch và dòng tiền tối ưu.
          </h1>
          <p className="text-base text-slate-600">
            Từ xi măng, thép, đến M&E nâng cấp, mọi danh mục đều được kiểm chứng CO/CQ và gắn với SLA giao hàng rõ ràng.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="search"
              value={heroSearch}
              onChange={(event) => setHeroSearch(event.target.value)}
              placeholder="Nhập vật tư, thương hiệu hoặc mã RFQ..."
              className="w-full rounded-2xl border border-slate-200 px-5 py-3 text-sm text-slate-800 shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
            />
            <Link
              to="/products"
              className="whitespace-nowrap rounded-2xl bg-gradient-to-r from-primary to-primary/80 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:shadow-primary/50"
            >
              Duyệt marketplace
            </Link>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-slate-600">
            <div>
              <p className="text-2xl font-semibold text-slate-900">+320</p>
              Nhà cung cấp đã thẩm định
            </div>
            <div>
              <p className="text-2xl font-semibold text-slate-900">48 giờ</p>
              Chốt báo giá nhanh nhất
            </div>
            <div>
              <p className="text-2xl font-semibold text-slate-900">-12%</p>
              Trung bình tiết kiệm chi phí
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.45em] text-slate-400">
            <span>Đối tác: Coteccons</span>
            <span>Hoà Bình</span>
            <span>Tập đoàn Hà Đô</span>
            <span>Central Village</span>
          </div>
        </div>

        <div className="relative min-h-[420px]">
          <div className="relative h-full rounded-[28px] border border-dashed border-primary/40 bg-gradient-to-br from-slate-900 via-slate-800 to-primary/20 p-4 text-white">
            <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur">
              <MaterialShowcase />
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-[32px] border border-white/15 bg-white/5 p-6 text-white backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm uppercase tracking-[0.4em] text-white/70">Chuỗi mua sắm 3 bước</p>
          <Link to="/my-account/rfq" className="text-sm font-semibold text-primary transition hover:text-primary/80">
            Khởi tạo RFQ demo
          </Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((step) => (
            <div key={step.title} className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <span className="text-xs font-semibold uppercase tracking-[0.4em] text-primary">{step.badge}</span>
              <p className="mt-3 text-lg font-semibold text-white">{step.title}</p>
              <p className="text-sm text-white/70">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-secondary">Danh mục trọng điểm</p>
            <h2 className="mt-1 text-3xl font-semibold text-white">Tìm nhanh đúng nhóm vật tư</h2>
          </div>
          <Link to="/products" className="text-sm font-semibold text-primary transition hover:text-primary/80">
            Xem toàn bộ danh mục
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_CARDS.map((category) => (
            <div key={category.label} className="flex items-start gap-4 rounded-3xl border border-white/10 bg-white/90 p-6 text-slate-900 shadow-lg shadow-slate-900/5">
              <div className="text-3xl">{category.icon}</div>
              <div>
                <p className="text-lg font-semibold">{category.label}</p>
                <p className="text-sm text-slate-500">{category.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-secondary">Sản phẩm nổi bật</p>
            <h2 className="mt-1 text-3xl font-semibold text-white">Được quan tâm tuần này</h2>
            <p className="text-sm text-slate-400">Gợi ý dựa trên công trình dân dụng & hạ tầng.</p>
          </div>
          <Link to="/products" className="text-sm font-semibold text-primary">
            Tìm thêm vật liệu
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loadingProducts && (
            <div className="col-span-full rounded-3xl border border-dashed border-white/20 bg-white/5 p-10 text-center text-white/80">
              Đang tải dữ liệu sản phẩm mô phỏng...
            </div>
          )}

          {!loadingProducts && products.length === 0 && (
            <div className="col-span-full rounded-3xl border border-white/10 bg-white/5 p-10 text-center text-white/80">
              Chưa có dữ liệu nổi bật, vui lòng thử lại sau.
            </div>
          )}

          {!loadingProducts &&
            products.map((product) => (
              <div key={product.id} className="flex flex-col rounded-[28px] border border-white/10 bg-white/95 p-6 text-slate-900 shadow-xl shadow-slate-900/10">
                <div className="aspect-video w-full overflow-hidden rounded-2xl bg-slate-100">
                  <img src={product.hinhAnh} alt={product.ten} className="h-full w-full object-cover" />
                </div>
                <p className="mt-4 text-xs uppercase tracking-[0.35em] text-secondary">{product.danhMuc}</p>
                <h3 className="mt-1 text-lg font-semibold">{product.ten}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-slate-500">{product.moTaNgan}</p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xl font-bold text-primary">
                    {product.giaVND.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
                  </span>
                  <Link to={`/products/${product.id}`} className="text-sm font-semibold text-secondary">
                    Xem chi tiết
                  </Link>
                </div>
              </div>
            ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-6 rounded-[32px] border border-white/10 bg-white/95 p-8 text-slate-900">
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-secondary">Flow RFQ & dự toán</p>
            <h2 className="mt-1 text-3xl font-semibold text-slate-900">Đơn giản hóa từ nhu cầu đến đặt hàng</h2>
          </div>

          <ol className="space-y-4 text-sm text-slate-600">
            {TIMELINE.map((item, index) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {index + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>

          <div className="rounded-3xl border border-slate-100 bg-gradient-to-br from-slate-50 to-secondary/10 p-6">
            <h3 className="text-xl font-semibold text-slate-900">Dự toán nhanh</h3>
            <p className="text-sm text-slate-500">Ước tính vật tư chính theo diện tích sàn. Số liệu tham khảo.</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold text-slate-700">
                Diện tích xây dựng (m²)
                <input
                  type="number"
                  min={1}
                  value={estimateArea}
                  onChange={(event) => setEstimateArea(event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 shadow-sm focus:border-primary focus:ring-2 focus:ring-primary/30"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
                Đơn giá tham khảo (₫/m²)
                <input
                  type="text"
                  value={COST_PER_SQM.toLocaleString("vi-VN")}
                  disabled
                  className="mt-2 w-full rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-base text-slate-700"
                />
              </label>
            </div>
            <div className="mt-4 rounded-2xl bg-white p-6 shadow-inner">
              <p className="text-sm text-slate-500">Ước tính tổng chi phí vật tư</p>
              <p className="mt-2 text-3xl font-bold text-primary">
                {estimatedCost.toLocaleString("vi-VN", { style: "currency", currency: "VND" })}
              </p>
              <p className="mt-2 text-xs text-slate-500">Gồm xi măng, thép, sơn, gạch và phụ kiện cơ bản (chưa gồm nhân công).</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <button className="rounded-full bg-secondary px-6 py-3 font-semibold text-white shadow-sm hover:bg-secondary-dark">
                Xuất báo cáo PDF
              </button>
              <Link to="/my-account/rfq" className="rounded-full border border-secondary px-6 py-3 font-semibold text-secondary">
                Gửi RFQ chi tiết
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-6 rounded-[32px] border border-white/10 bg-white/5 p-8 text-white backdrop-blur">
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-white/70">Tin tức & cập nhật</p>
            <h2 className="mt-1 text-3xl font-semibold">Nhịp đập thị trường</h2>
          </div>
          <ul className="space-y-4 text-sm text-white/80">
            {NEWS.map((news) => (
              <li key={news.headline} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="font-semibold text-white">{news.headline}</p>
                <p className="text-xs uppercase tracking-[0.35em] text-white/60">{news.date}</p>
              </li>
            ))}
          </ul>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-white/80">
            <p className="text-xs uppercase tracking-[0.4em] text-white/60">Tư vấn cá nhân</p>
            <p className="mt-2 text-lg font-semibold text-white">Đặt lịch demo 1:1 cùng chuyên gia mua sắm</p>
            <Link to="/register" className="mt-4 inline-flex items-center text-sm font-semibold text-primary">
              Đặt lịch ngay
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
