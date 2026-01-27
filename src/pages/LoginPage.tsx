import { FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { useAuth } from "../context/AuthContext";
import type { AppRole } from "../context/AuthContext";

interface DemoAccount {
  label: string;
  role: AppRole;
  email: string;
  password: string;
  note: string;
}

const ROLE_DESTINATIONS: Record<AppRole, string> = {
  admin: "/admin",
  supplier: "/supplier",
  buyer: "/my-account",
};

const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    label: "Admin",
    role: "admin",
    email: "admin@vatlieu.pro",
    password: "123456",
    note: "Full access",
  },
  {
    label: "Supplier",
    role: "supplier",
    email: "nhacungcap@vatlieu.pro",
    password: "123456",
    note: "Manage products & orders",
  },
  {
    label: "Buyer",
    role: "buyer",
    email: "nguoimua@vatlieu.pro",
    password: "123456",
    note: "Buy & view history",
  },
];

const LoginPage = () => {
  const { login, isAuthenticating, role } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState(DEMO_ACCOUNTS[0].email);
  const [password, setPassword] = useState(DEMO_ACCOUNTS[0].password);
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
                <li>• Chọn tài khoản demo phù hợp vai trò của bạn.</li>
                <li>• Mật khẩu mặc định: 123456.</li>
                <li>• Đăng nhập để mở đúng khu vực quản trị.</li>
              </ul>
            </div>
            <p className="text-xs text-white/60">
              Mọi dữ liệu ở môi trường mô phỏng sẽ tự làm mới sau mỗi phiên.
            </p>
          </div>
        </div>
        <div className="flex w-full flex-col gap-8 bg-white p-10 text-slate-900">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-secondary">Đăng nhập</p>
            <h2 className="mt-3 text-3xl font-semibold">Truy cập bảng điều khiển</h2>
            <p className="mt-2 text-sm text-slate-500">
              Điền email demo và mật khẩu mặc định để thử nghiệm phân quyền buyer / supplier / admin.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <Input
              label="Email đăng nhập"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@vatlieu.pro"
              autoComplete="email"
              required
            />
            <Input
              label="Mật khẩu"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="123456"
              autoComplete="current-password"
              required
            />

            {error && <p className="text-sm text-rose-500">{error}</p>}

            <Button type="submit" disabled={isAuthenticating} fullWidth>
              {isAuthenticating ? "Đang xác thực..." : "Đăng nhập"}
            </Button>
          </form>

          <div className="rounded-3xl bg-slate-100/90 p-4 text-sm text-slate-600 shadow-inner">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.35em] text-secondary">Tài khoản demo</p>
              <span className="text-xs text-slate-500">Mật khẩu chung: 123456</span>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {DEMO_ACCOUNTS.map((account) => (
                <button
                  type="button"
                  key={account.role}
                  onClick={() => {
                    setEmail(account.email);
                    setPassword(account.password);
                  }}
                  className="group rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-sm transition hover:border-secondary/50 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-secondary/60"
                >
                  <p className="text-xs uppercase tracking-wide text-secondary">{account.label}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">{account.email}</p>
                  <p className="text-xs text-slate-500">
                    {account.note} · <span className="font-mono">123456</span>
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
