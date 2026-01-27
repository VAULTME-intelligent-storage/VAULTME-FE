import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { register as registerUser } from "../services/mock/api";

const passwordInputClasses =
  "rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-normal text-gray-900 shadow-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [company, setCompany] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [confirmPasswordError, setConfirmPasswordError] = useState<string | undefined>();

  const validatePasswords = () => {
    let isValid = true;
    const trimmedPassword = password.trim();
    const trimmedConfirm = confirmPassword.trim();

    if (!trimmedPassword) {
      setPasswordError("Vui lòng nhập mật khẩu.");
      isValid = false;
    } else if (trimmedPassword.length < 6) {
      setPasswordError("Mật khẩu phải từ 6 ký tự.");
      isValid = false;
    } else {
      setPasswordError(undefined);
    }

    if (!trimmedConfirm) {
      setConfirmPasswordError("Vui lòng nhập lại mật khẩu.");
      isValid = false;
    } else if (trimmedPassword && trimmedPassword !== trimmedConfirm) {
      setConfirmPasswordError("Mật khẩu không khớp.");
      isValid = false;
    } else {
      setConfirmPasswordError(undefined);
    }

    return isValid;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    if (!validatePasswords()) {
      return;
    }

    setError(undefined);
    setIsSubmitting(true);
    try {
      const sanitizedEmail = email.trim().toLowerCase();
      const normalizedPassword = password.trim();
      const response = await registerUser({
        congTy: company.trim(),
        hoTen: contactName.trim(),
        email: sanitizedEmail,
        dienThoai: phone.trim(),
        vaiTro: "nguoi_mua",
        password: normalizedPassword,
      });

      navigate("/verify-email", {
        replace: false,
        state: {
          email: sanitizedEmail,
          tempId: response.tempId,
        },
      });
    } catch (submitError) {
      setError((submitError as Error).message || "Không thể khởi tạo đăng ký. Vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_bottom,rgba(0,191,165,0.25),transparent_55%)] px-4 py-10">
      <div className="w-full max-w-3xl rounded-[36px] border border-white/10 bg-white/95 p-10 text-slate-900 shadow-2xl shadow-slate-900/20">
        <div className="mb-6 flex justify-end">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-primary/50 hover:text-primary"
          >
            <span aria-hidden="true">←</span>
            Về trang chủ
          </Link>
        </div>
        <p className="text-xs uppercase tracking-[0.45em] text-secondary">Khởi tạo tài khoản</p>
        <h1 className="mt-2 text-3xl font-semibold">Đăng ký nhà mua hoặc nhà cung cấp</h1>
        <p className="mt-2 text-sm text-slate-500">
          Điền thông tin cơ bản. Đội ngũ của chúng tôi sẽ liên hệ trong vòng 24h để kích hoạt tài khoản thực tế.
        </p>

        <form className="mt-8 grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
          <Input label="Tên công ty" value={company} onChange={(event) => setCompany(event.target.value)} required />
          <Input label="Người liên hệ" value={contactName} onChange={(event) => setContactName(event.target.value)} required />
          <Input label="Email công việc" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <Input label="Điện thoại" value={phone} onChange={(event) => setPhone(event.target.value)} required />
          <Input label="Loại tài khoản" value="Nhà mua B2B" disabled className="bg-slate-100" />
          <Input label="Địa bàn hoạt động" placeholder="TP.HCM, Hà Nội..." />
          <div>
            <label className="flex flex-col gap-1 text-sm font-semibold text-gray-700">
              Mật khẩu
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setPasswordError(undefined);
                  }}
                  placeholder="Tối thiểu 6 ký tự"
                  className={`${passwordInputClasses} pr-12`}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 transition hover:text-gray-600"
                  aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {passwordError && <span className="text-xs font-normal text-rose-500">{passwordError}</span>}
            </label>
          </div>
          <div>
            <label className="flex flex-col gap-1 text-sm font-semibold text-gray-700">
              Nhập lại mật khẩu
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(event) => {
                    setConfirmPassword(event.target.value);
                    setConfirmPasswordError(undefined);
                  }}
                  placeholder="Nhập lại giống mật khẩu"
                  className={`${passwordInputClasses} pr-12`}
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 transition hover:text-gray-600"
                  aria-label={showConfirmPassword ? "Ẩn mật khẩu xác nhận" : "Hiện mật khẩu xác nhận"}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {confirmPasswordError && (
                <span className="text-xs font-normal text-rose-500">{confirmPasswordError}</span>
              )}
            </label>
          </div>
          {error && (
            <p className="sm:col-span-2 text-sm text-rose-500">{error}</p>
          )}
          <div className="sm:col-span-2">
            <Button type="submit" fullWidth disabled={isSubmitting}>
              {isSubmitting ? "Đang gửi mã xác thực..." : "Gửi yêu cầu đăng ký"}
            </Button>
          </div>
        </form>

        <p className="mt-4 text-sm text-slate-500">
          Sau khi gửi, hệ thống sẽ cấp mã OTP mô phỏng trong vòng vài giây để xác minh email trước khi tạo tài khoản.
        </p>

        <p className="mt-6 text-center text-sm text-slate-500">
          Đã có tài khoản?
          <Link to="/login" className="font-semibold text-secondary hover:text-primary">
            &nbsp;Quay lại đăng nhập
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
