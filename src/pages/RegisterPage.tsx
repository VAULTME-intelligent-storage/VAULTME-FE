import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/common/Button";
import Input from "../components/common/Input";

const RegisterPage = () => {
  const [company, setCompany] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_bottom,rgba(0,191,165,0.25),transparent_55%)] px-4 py-10">
      <div className="w-full max-w-3xl rounded-[36px] border border-white/10 bg-white/95 p-10 text-slate-900 shadow-2xl shadow-slate-900/20">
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
          <div className="sm:col-span-2">
            <Button type="submit" fullWidth>
              Gửi yêu cầu đăng ký
            </Button>
          </div>
        </form>

        {submitted && (
          <p className="mt-4 text-sm text-emerald-600">
            Yêu cầu của bạn đã được ghi nhận. Nhân viên hỗ trợ sẽ chủ động liên hệ để hoàn tất quy trình.
          </p>
        )}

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
