import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { useAuth } from "../context/AuthContext";
import { verifyOtp } from "../services/mock/api";

interface VerifyEmailState {
  email?: string;
  tempId?: string;
}

const OTP_LENGTH = 6;

const VerifyEmailPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [otpCode, setOtpCode] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | undefined>();

  const state = useMemo(() => (location.state as VerifyEmailState) || {}, [location.state]);
  const email = state.email;
  const tempId = state.tempId;

  useEffect(() => {
    if (!email || !tempId) {
      navigate("/register", { replace: true });
    }
  }, [email, tempId, navigate]);

  useEffect(() => {
    if (!toastMessage) {
      return;
    }
    const timeout = window.setTimeout(() => setToastMessage(undefined), 4000);
    return () => window.clearTimeout(timeout);
  }, [toastMessage]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const digitsOnly = event.target.value.replace(/\D/g, "");
    setOtpCode(digitsOnly.slice(0, OTP_LENGTH));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!tempId || !email) {
      return;
    }
    if (otpCode.length !== OTP_LENGTH) {
      setError("Vui lòng nhập đủ 6 chữ số.");
      return;
    }

    setIsSubmitting(true);
    setError(undefined);
    try {
      await verifyOtp(tempId, otpCode);
      await login(email, "123456");
      navigate("/", { replace: true });
    } catch (submitError) {
      setError((submitError as Error).message || "Không thể xác thực mã. Vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResend = () => {
    if (!email) {
      return;
    }
    const logMessage = `EMAIL SENT TO ${email}: Your code is 123456`;
    if (typeof console !== "undefined") {
      console.info ? console.info(logMessage) : console.log(logMessage);
    }
    setToastMessage("Mã xác nhận mới đã được gửi. Vui lòng kiểm tra hộp thư của bạn.");
  };

  if (!email || !tempId) {
    return null;
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 px-4 py-16 text-slate-900">
      {toastMessage && (
        <div className="absolute top-10 w-full max-w-md rounded-2xl border border-emerald-200 bg-emerald-50/90 px-4 py-3 text-center text-sm text-emerald-800 shadow-xl">
          {toastMessage}
        </div>
      )}
      <div className="w-full max-w-md rounded-[32px] border border-white/10 bg-white/95 p-10 shadow-[0_30px_120px_rgba(0,0,0,0.35)]">
        <div className="mb-6 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.35em] text-secondary">
          <span>Vatlieu Pro</span>
          <Link to="/login" className="tracking-normal text-[11px] text-slate-500 hover:text-primary">
            Đăng nhập
          </Link>
        </div>
        <p className="text-xs uppercase tracking-[0.4em] text-secondary">Bước 2</p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900">Xác thực tài khoản</h1>
        <p className="mt-3 text-sm text-slate-500">
          Mã xác nhận đã được gửi đến email <span className="font-semibold text-primary">{email}</span>.
          Vui lòng nhập mã 6 chữ số để hoàn tất kích hoạt.
        </p>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <Input
            label="Mã xác nhận"
            value={otpCode}
            onChange={handleChange}
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={OTP_LENGTH}
            placeholder="_ _ _ _ _ _"
            className="text-center text-3xl tracking-[0.6em]"
            autoFocus
            required
          />

          {error && <p className="text-sm text-rose-500">{error}</p>}

          <Button type="submit" fullWidth disabled={isSubmitting}>
            {isSubmitting ? "Đang xác thực..." : "Xác nhận"}
          </Button>
        </form>

        <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
          <button
            type="button"
            onClick={handleResend}
            className="font-semibold text-secondary transition hover:text-primary"
          >
            Gửi lại mã
          </button>
          <Link to="/register" className="text-slate-400 hover:text-primary">
            Đăng ký lại
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmailPage;
