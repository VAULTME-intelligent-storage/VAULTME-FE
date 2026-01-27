import { Link, useLocation } from "react-router-dom";

const CTA_STATS = [
  { label: "Nhà cung cấp thẩm định", value: "5.200+" },
  { label: "RFQ xử lý mỗi tháng", value: "380" },
  { label: "Tỷ lệ chốt đơn", value: "78%" },
];

const MARKETPLACE_LINKS = [
  { label: "Danh mục sản phẩm", to: "/products" },
  { label: "RFQ Hub", to: "/my-account/rfq" },
  { label: "Nhà cung cấp", to: "/supplier" },
  { label: "Bảng điều khiển", to: "/my-account" },
];

const SUPPORT_LINKS = [
  { label: "Trung tâm trợ giúp", to: "/support" },
  { label: "Tài liệu API", to: "/docs" },
  { label: "Điều khoản", to: "/terms" },
  { label: "Chính sách bảo mật", to: "/privacy" },
];

const CONTACT_INFO = [
  "Hotline: 1900 1234",
  "Email: hello@vatlieupro.com",
  "Văn phòng: 18 Nguyễn Trãi, Q.1, TP.HCM",
];

const DASHBOARD_PREFIXES = ["/my-account", "/supplier", "/admin"];

const Footer = () => {
  const { pathname } = useLocation();
  const hideHeroCTA = DASHBOARD_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  return (
    <footer className="mt-10 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-10">
        {!hideHeroCTA && (
          <div className="grid gap-8 rounded-[32px] border border-white/15 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-8 text-left shadow-2xl shadow-slate-900/30 lg:grid-cols-[1.2fr,0.8fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-primary">Tăng tốc chuỗi cung ứng</p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight">
                Kết nối nhà mua & nhà cung cấp vật liệu xây dựng trong cùng một không gian số.
              </h2>
              <p className="mt-3 text-sm text-slate-300">
                Đội ngũ vận hành 24/7 hỗ trợ kiểm định, thương lượng và điều phối giao nhận để bạn tập trung vào thi công.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/register"
                  className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:bg-primary/90"
                >
                  Đăng ký trở thành đối tác
                </Link>
                <Link
                  to="/products"
                  className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white hover:text-white"
                >
                  Khám phá marketplace
                </Link>
              </div>
            </div>
            <div className="grid gap-4 rounded-3xl bg-white/5 p-5 backdrop-blur">
              {CTA_STATS.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-300">{stat.label}</p>
                  <p className="mt-1 text-2xl font-semibold text-white">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xl font-semibold text-white">Material Hub</p>
          <p className="mt-3 text-sm text-slate-300">
            Nền tảng trung gian giúp đội dự án mua sắm xi măng, thép, sơn, M&E và hơn 60.000 danh mục vật tư một cách minh bạch.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Marketplace</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            {MARKETPLACE_LINKS.map((link) => (
              <li key={link.label}>
                <Link className="transition hover:text-white" to={link.to}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Hỗ trợ</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            {SUPPORT_LINKS.map((link) => (
              <li key={link.label}>
                <Link className="transition hover:text-white" to={link.to}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">Liên hệ</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            {CONTACT_INFO.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <form className="mt-4 flex gap-3">
            <input
              type="email"
              placeholder="Nhập email"
              className="flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-white/60 outline-none transition focus:border-primary"
            />
            <button
              type="submit"
              className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary/90"
            >
              Gửi
            </button>
          </form>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Material Hub. Bảo lưu mọi quyền.</p>
        <div className="flex flex-wrap gap-4">
          <Link className="transition hover:text-white" to="/terms">
            Điều khoản sử dụng
          </Link>
          <Link className="transition hover:text-white" to="/privacy">
            Chính sách bảo mật
          </Link>
          <Link className="transition hover:text-white" to="/support">
            Hỗ trợ khách hàng
          </Link>
        </div>
      </div>
    </div>
  </footer>
  );
};

export default Footer;
