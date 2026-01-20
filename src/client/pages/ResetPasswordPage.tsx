import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';

const ResetPasswordPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const token = searchParams.get('token');

    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [validatingToken, setValidatingToken] = useState(true);
    const [tokenValid, setTokenValid] = useState(false);

    useEffect(() => {
        if (!token) {
            setError('Link không hợp lệ');
            setValidatingToken(false);
            return;
        }

        validateToken();
    }, [token]);

    const validateToken = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/password/validate-token', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ token })
            });

            const data = await response.json();

            if (response.ok && data.valid) {
                setTokenValid(true);
            } else {
                setError('Link đặt lại mật khẩu không hợp lệ hoặc đã hết hạn');
            }
        } catch (err) {
            setError('Có lỗi xảy ra khi xác thực link');
        } finally {
            setValidatingToken(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (newPassword.length < 6) {
            setError('Mật khẩu phải có ít nhất 6 ký tự');
            return;
        }

        if (newPassword !== confirmPassword) {
            setError('Mật khẩu xác nhận không khớp');
            return;
        }

        setLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/password/reset', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ token, newPassword })
            });

            const data = await response.json();

            if (response.ok) {
                alert('Đặt lại mật khẩu thành công! Vui lòng đăng nhập.');
                navigate('/login');
            } else {
                setError(data.error || 'Đặt lại mật khẩu thất bại');
            }
        } catch (err) {
            setError('Có lỗi xảy ra. Vui lòng thử lại sau.');
        } finally {
            setLoading(false);
        }
    };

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

    const passwordStrength = getPasswordStrength(newPassword);

    if (validatingToken) {
        return (
            <div style={{ maxWidth: '500px', margin: '4rem auto', padding: '2rem', textAlign: 'center' }}>
                <p>Đang xác thực link...</p>
            </div>
        );
    }

    if (!tokenValid) {
        return (
            <div style={{ maxWidth: '500px', margin: '4rem auto', padding: '2rem' }}>
                <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>❌</div>
                    <h1 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#e74c3c' }}>
                        Link không hợp lệ
                    </h1>
                    <p style={{ color: '#7f8c8d', marginBottom: '2rem' }}>
                        {error || 'Link đặt lại mật khẩu không hợp lệ hoặc đã hết hạn'}
                    </p>
                    <Link to="/forgot-password">
                        <Button>Yêu cầu link mới</Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '500px', margin: '4rem auto', padding: '2rem' }}>
            <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '1rem', textAlign: 'center', color: '#2c3e50' }}>
                    Đặt lại mật khẩu
                </h1>

                <p style={{ color: '#7f8c8d', marginBottom: '2rem', textAlign: 'center' }}>
                    Nhập mật khẩu mới của bạn
                </p>

                {error && (
                    <div style={{
                        backgroundColor: '#fee',
                        border: '1px solid #e74c3c',
                        color: '#e74c3c',
                        padding: '1rem',
                        borderRadius: '4px',
                        marginBottom: '1rem'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <Input
                        type="password"
                        value={newPassword}
                        onChange={setNewPassword}
                        label="Mật khẩu mới"
                        placeholder="Ít nhất 6 ký tự"
                        required
                    />

                    {newPassword && (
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
                        </div>
                    )}

                    <Input
                        type="password"
                        value={confirmPassword}
                        onChange={setConfirmPassword}
                        label="Xác nhận mật khẩu"
                        placeholder="Nhập lại mật khẩu"
                        required
                    />

                    <Button type="submit" fullWidth disabled={loading}>
                        {loading ? 'Đang xử lý...' : 'Đặt lại mật khẩu'}
                    </Button>
                </form>

                <div style={{ marginTop: '1.5rem', textAlign: 'center', color: '#7f8c8d' }}>
                    <Link to="/login" style={{ color: '#3498db', textDecoration: 'none', fontWeight: '500' }}>
                        Quay lại đăng nhập
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ResetPasswordPage;
