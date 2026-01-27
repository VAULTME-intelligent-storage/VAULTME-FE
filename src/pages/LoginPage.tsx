import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { useAuth } from "../context/AuthContext";
import type { AppRole } from "../context/AuthContext";

const ROLE_DESTINATIONS: Record<AppRole, string> = {
  admin: "/admin",
  supplier: "/supplier",
  buyer: "/my-account",
};

const LoginPage = () => {
  const { login, isAuthenticating, role } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    if (!role) {
      return;
    }
    const nextRoute = ROLE_DESTINATIONS[role] || "/";
    navigate(nextRoute, { replace: true });
  }, [role, navigate]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(undefined);
    try {
      await login(email.trim(), password.trim());
    } catch (submitError) {
      setError((submitError as Error).message || "Không thể đăng nhập. Vui lòng thử lại.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 px-4 py-16 text-white">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-[36px] border border-white/10 bg-white/5 shadow-[0_40px_120px_rgba(15,23,42,0.6)] backdrop-blur-xl lg:grid-cols-2">
        <div className="hidden flex-col justify-between border-r border-white/10 p-10 lg:flex">
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-secondary">Vatlieu Pro</p>
            <h1 className="mt-6 text-4xl font-semibold leading-tight">
              Trung tâm điều hành vật liệu xây dựng
            </h1>
            <p className="mt-4 text-sm text-white/80">
              Theo dõi RFQ, đơn hàng và hiệu suất nhà cung cấp trong một bảng điều khiển duy nhất.
            </p>
          </div>
          <div className="space-y-4 text-sm text-white/80">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.35em] text-secondary">Quy trình</p>
              <ul className="mt-3 space-y-2 text-white/90">
                <li>• Nhập email doanh nghiệp và mật khẩu được cấp.</li>
                <li>• Đảm bảo thông tin đăng nhập được bảo mật.</li>
                <li>• Đăng nhập để mở đúng khu vực quản trị.</li>
              </ul>
            </div>
            <p className="text-xs text-white/60">
              Mọi dữ liệu ở môi trường mô phỏng sẽ tự làm mới sau mỗi phiên.
            </p>
          </div>
        </div>
        <div className="flex w-full flex-col gap-8 bg-white p-10 text-slate-900">
          <div className="flex justify-end">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-primary/50 hover:text-primary"
            >
              <span aria-hidden="true">←</span>
              Về trang chủ
            </Link>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-secondary">Đăng nhập</p>
            <h2 className="mt-3 text-3xl font-semibold">Truy cập bảng điều khiển</h2>
            <p className="mt-2 text-sm text-slate-500">
              Điền thông tin đăng nhập do quản trị viên cung cấp để truy cập đúng phân hệ (buyer / supplier / admin).
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <Input
              label="Email đăng nhập"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
            <Input
              label="Mật khẩu"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
            />

            {error && <p className="text-sm text-rose-500">{error}</p>}

            <Button type="submit" disabled={isAuthenticating} fullWidth>
              {isAuthenticating ? "Đang xác thực..." : "Đăng nhập"}
            </Button>
          </form>

        </div>
      </div>
    </div>
  );
};

export default LoginPage;
