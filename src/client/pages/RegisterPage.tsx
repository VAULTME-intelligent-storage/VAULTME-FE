import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import Input from '../components/Input';
import Select from '../components/Select';
import Button from '../components/Button';

const RegisterPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [role, setRole] = useState<'user' | 'staff' | 'admin'>('user');
    const [address, setAddress] = useState('');
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [error, setError] = useState('');
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const getPasswordStrength = (password: string): { strength: number; label: string; color: string } => {
        if (password.length === 0) return { strength: 0, label: '', color: '' };
        if (password.length < 6) return { strength: 25, label: 'Yếu', color: '#e74c3c' };

        let strength = 25;
        if (password.length >= 8) strength += 25;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 25;
        if (/[0-9]/.test(password)) strength += 15;
        if (/[^a-zA-Z0-9]/.test(password)) strength += 10;

        if (strength < 50) return { strength, label: 'Trung bình', color: '#f39c12' };
        if (strength < 75) return { strength, label: 'Khá', color: '#3498db' };
        return { strength, label: 'Mạnh', color: '#27ae60' };
    };

    const validateForm = (): boolean => {
        const errors: Record<string, string> = {};

        if (!name.trim() || name.length < 2) {
            errors.name = 'Tên phải có ít nhất 2 ký tự';
        }

        if (!/\S+@\S+\.\S+/.test(email)) {
            errors.email = 'Email không hợp lệ';
        }

        if (!/^(0|\+84)[0-9]{9,10}$/.test(phone.replace(/\s/g, ''))) {
            errors.phone = 'Số điện thoại không hợp lệ';
        }

        if (password.length < 6) {
            errors.password = 'Mật khẩu phải có ít nhất 6 ký tự';
        }

        if (password !== confirmPassword) {
            errors.confirmPassword = 'Mật khẩu xác nhận không khớp';
        }

        if (!acceptTerms) {
            errors.terms = 'Bạn phải đồng ý với điều khoản sử dụng';
        }

        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setFieldErrors({});

        if (!validateForm()) {
            return;
        }

        setLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email,
                    password,
                    name,
                    phone,
                    role,
                    address: address || undefined
                })
            });

            const data = await response.json();

            if (response.ok) {
                login(data.token, data.user);
                navigate('/');
            } else {
                setError(data.error || 'Đăng ký thất bại');
            }
        } catch (err) {
            setError('Có lỗi xảy ra. Vui lòng thử lại sau.');
        } finally {
            setLoading(false);
        }
    };

    const passwordStrength = getPasswordStrength(password);

    return (
        <div style={{ maxWidth: '550px', margin: '3rem auto', padding: '2rem' }}>
            <div style={{ backgroundColor: 'white', padding: '2.5rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>📝</div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: '#2c3e50' }}>
                        Đăng ký tài khoản
                    </h1>
                    <p style={{ color: '#7f8c8d', fontSize: '0.95rem' }}>
                        Tạo tài khoản để bắt đầu
                    </p>
                </div>

                {error && (
                    <div style={{
                        backgroundColor: '#fee',
                        border: '1px solid #e74c3c',
                        color: '#e74c3c',
                        padding: '1rem',
                        borderRadius: '4px',
                        marginBottom: '1rem',
                        fontSize: '0.9rem'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div>
                        <Input
                            type="text"
                            value={name}
                            onChange={setName}
                            label="Họ và tên"
                            placeholder="Nguyễn Văn A"
                            required
                        />
                        {fieldErrors.name && (
                            <p style={{ color: '#e74c3c', fontSize: '0.85rem', marginTop: '-0.5rem', marginBottom: '0.5rem' }}>
                                {fieldErrors.name}
                            </p>
                        )}
                    </div>

                    <div>
                        <Input
                            type="email"
                            value={email}
                            onChange={setEmail}
                            label="Email"
                            placeholder="email@example.com"
                            required
                        />
                        {fieldErrors.email && (
                            <p style={{ color: '#e74c3c', fontSize: '0.85rem', marginTop: '-0.5rem', marginBottom: '0.5rem' }}>
                                {fieldErrors.email}
                            </p>
                        )}
                    </div>

                    <div>
                        <Input
                            type="tel"
                            value={phone}
                            onChange={setPhone}
                            label="Số điện thoại"
                            placeholder="0912345678"
                            required
                        />
                        {fieldErrors.phone && (
                            <p style={{ color: '#e74c3c', fontSize: '0.85rem', marginTop: '-0.5rem', marginBottom: '0.5rem' }}>
                                {fieldErrors.phone}
                            </p>
                        )}
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: '0.5rem',
                            fontWeight: '500',
                            color: '#2c3e50'
                        }}>
                            Mật khẩu <span style={{ color: '#e74c3c' }}>*</span>
                        </label>
                        <div style={{ position: 'relative' }}>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Ít nhất 6 ký tự"
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    paddingRight: '3rem',
                                    border: '1px solid #bdc3c7',
                                    borderRadius: '4px',
                                    fontSize: '1rem',
                                    outline: 'none'
                                }}
                                onFocus={(e) => {
                                    e.currentTarget.style.borderColor = '#3498db';
                                }}
                                onBlur={(e) => {
                                    e.currentTarget.style.borderColor = '#bdc3c7';
                                }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: 'absolute',
                                    right: '0.75rem',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontSize: '0.85rem',
                                    color: '#7f8c8d',
                                    fontWeight: '500'
                                }}
                            >
                                {showPassword ? 'Ẩn' : 'Hiện'}
                            </button>
                        </div>
                        {fieldErrors.password && (
                            <p style={{ color: '#e74c3c', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                                {fieldErrors.password}
                            </p>
                        )}
                    </div>

                    {password && (
                        <div style={{ marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.85rem' }}>
                                <span>Độ mạnh mật khẩu:</span>
                                <span style={{ color: passwordStrength.color, fontWeight: 'bold' }}>
                                    {passwordStrength.label}
                                </span>
                            </div>
                            <div style={{
                                width: '100%',
                                height: '4px',
                                backgroundColor: '#ecf0f1',
                                borderRadius: '2px',
                                overflow: 'hidden'
                            }}>
                                <div style={{
                                    width: `${passwordStrength.strength}%`,
                                    height: '100%',
                                    backgroundColor: passwordStrength.color,
                                    transition: 'all 0.3s'
                                }} />
                            </div>
                            <p style={{ fontSize: '0.8rem', color: '#7f8c8d', marginTop: '0.25rem' }}>
                                Gợi ý: Sử dụng chữ hoa, chữ thường, số và ký tự đặc biệt
                            </p>
                        </div>
                    )}

                    <div>
                        <Input
                            type="password"
                            value={confirmPassword}
                            onChange={setConfirmPassword}
                            label="Xác nhận mật khẩu"
                            placeholder="Nhập lại mật khẩu"
                            required
                        />
                        {fieldErrors.confirmPassword && (
                            <p style={{ color: '#e74c3c', fontSize: '0.85rem', marginTop: '-0.5rem', marginBottom: '0.5rem' }}>
                                {fieldErrors.confirmPassword}
                            </p>
                        )}
                    </div>

                    <Select
                        value={role}
                        onChange={(value) => setRole(value as 'user' | 'staff' | 'admin')}
                        options={[
                            { value: 'user', label: 'Người mua - Tìm kiếm và mua vật liệu xây dựng' },
                            { value: 'staff', label: 'Nhân viên - Quản lý sản phẩm và đơn hàng' },
                            { value: 'admin', label: 'Quản trị viên - Quản lý toàn hệ thống' }
                        ]}
                        label="Vai trò"
                        required
                    />

                    <Input
                        type="text"
                        value={address}
                        onChange={setAddress}
                        label="Địa chỉ (Tùy chọn)"
                        placeholder="123 Đường ABC, Quận XYZ, TP.HCM"
                    />

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'flex', alignItems: 'start', cursor: 'pointer', fontSize: '0.9rem', color: '#2c3e50' }}>
                            <input
                                type="checkbox"
                                checked={acceptTerms}
                                onChange={(e) => setAcceptTerms(e.target.checked)}
                                style={{ marginRight: '0.5rem', marginTop: '0.2rem', cursor: 'pointer' }}
                            />
                            <span>
                                Tôi đồng ý với{' '}
                                <a href="#" style={{ color: '#3498db', textDecoration: 'none' }}>
                                    điều khoản sử dụng
                                </a>{' '}
                                và{' '}
                                <a href="#" style={{ color: '#3498db', textDecoration: 'none' }}>
                                    chính sách bảo mật
                                </a>
                            </span>
                        </label>
                        {fieldErrors.terms && (
                            <p style={{ color: '#e74c3c', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                                {fieldErrors.terms}
                            </p>
                        )}
                    </div>

                    <Button type="submit" fullWidth disabled={loading}>
                        {loading ? 'Đang đăng ký...' : 'Đăng ký'}
                    </Button>
                </form>

                <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid #ecf0f1', textAlign: 'center' }}>
                    <p style={{ color: '#7f8c8d', fontSize: '0.95rem' }}>
                        Đã có tài khoản?{' '}
                        <Link to="/login" style={{ color: '#3498db', textDecoration: 'none', fontWeight: '500' }}>
                            Đăng nhập
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;