import { FormEvent, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const { login, isAuthenticating } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("buyer.le-hoang@demo.vn");
  const [password, setPassword] = useState("demo-password");
  const [error, setError] = useState<string | undefined>();

  const redirectTo = (location.state as { from?: { pathname?: string } })?.from?.pathname || "/";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(undefined);
    try {
      await login(email, password);
      navigate(redirectTo, { replace: true });
    } catch (submitError) {
      setError((submitError as Error).message || "Không thể đăng nhập. Vui lòng thử lại.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,rgba(255,107,0,0.2),transparent_60%)] px-4 py-10">
      <div className="grid w-full max-w-4xl gap-0 overflow-hidden rounded-[36px] border border-white/10 bg-white/5 text-white shadow-2xl shadow-slate-900/30 backdrop-blur-lg lg:grid-cols-[1.1fr,0.9fr]">
        <div className="hidden flex-col justify-between border-r border-white/10 p-8 lg:flex">
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-secondary">Vật Liệu Pro</p>
            <h1 className="mt-4 text-3xl font-semibold">Trung tâm đăng nhập</h1>
            <p className="mt-2 text-sm text-white/80">Truy cập bảng điều khiển để theo dõi RFQ, đơn hàng và nhà cung cấp.</p>
          </div>
          <ul className="space-y-3 text-sm text-white/80">
            <li>• Đăng nhập bằng tài khoản demo có sẵn.</li>
            <li>• Phân quyền buyer/supplier/admin.</li>
            <li>• Phiên mô phỏng, dữ liệu sẽ tự reset.</li>
          </ul>
        </div>
        <div className="bg-white p-10 text-slate-900">
          <p className="text-xs uppercase tracking-[0.4em] text-secondary">Đăng nhập</p>
          <h2 className="mt-2 text-3xl font-semibold">Sử dụng email demo</h2>
          <p className="mt-2 text-sm text-slate-500">Bạn có thể dùng các tài khoản buyer, supplier hoặc admin đã có sẵn.</p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <Input
              label="Email đăng nhập"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="quan.admin@vlxdpro.vn"
              required
            />
            <Input
              label="Mật khẩu mô phỏng"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Nhập bất kỳ chuỗi nào"
              required
            />

            {error && <p className="text-sm text-rose-500">{error}</p>}

            <Button type="submit" disabled={isAuthenticating} fullWidth>
              {isAuthenticating ? "Đang xác thực..." : "Đăng nhập"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Chưa có tài khoản?
            <Link to="/register" className="font-semibold text-secondary hover:text-primary">
              &nbsp;Đăng ký ngay
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
