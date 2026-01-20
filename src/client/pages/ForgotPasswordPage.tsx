import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';

const ForgotPasswordPage: React.FC = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [resetToken, setResetToken] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/password/forgot', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email })
            });

            const data = await response.json();

            if (response.ok) {
                setMessage(data.message);
                if (data.token) {
                    setResetToken(data.token);
                }
            } else {
                setError(data.error || 'Có lỗi xảy ra');
            }
        } catch (err) {
            setError('Có lỗi xảy ra. Vui lòng thử lại sau.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '500px', margin: '4rem auto', padding: '2rem' }}>
            <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '1rem', textAlign: 'center', color: '#2c3e50' }}>
                    Quên mật khẩu
                </h1>

                <p style={{ color: '#7f8c8d', marginBottom: '2rem', textAlign: 'center' }}>
                    Nhập email của bạn để nhận link đặt lại mật khẩu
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

                {message && (
                    <div style={{
                        backgroundColor: '#d5f4e6',
                        border: '1px solid #27ae60',
                        color: '#27ae60',
                        padding: '1rem',
                        borderRadius: '4px',
                        marginBottom: '1rem'
                    }}>
                        {message}
                    </div>
                )}

                {resetToken && (
                    <div style={{
                        backgroundColor: '#eef6fc',
                        border: '1px solid #3498db',
                        padding: '1rem',
                        borderRadius: '4px',
                        marginBottom: '1rem'
                    }}>
                        <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: '#2c3e50' }}>
                            <strong>Link đặt lại mật khẩu (Demo):</strong>
                        </p>
                        <Link
                            to={`/reset-password?token=${resetToken}`}
                            style={{
                                color: '#3498db',
                                wordBreak: 'break-all',
                                fontSize: '0.85rem'
                            }}
                        >
                            {window.location.origin}/reset-password?token={resetToken}
                        </Link>
                        <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: '#7f8c8d' }}>
                            Trong production, link này sẽ được gửi qua email
                        </p>
                    </div>
                )}

                {!message && (
                    <form onSubmit={handleSubmit}>
                        <Input
                            type="email"
                            value={email}
                            onChange={setEmail}
                            label="Email"
                            placeholder="email@gmail.com"
                            required
                        />

                        <Button type="submit" disabled={loading}>
                            {loading ? 'Đang gửi...' : 'Gửi link đặt lại mật khẩu'}
                        </Button>
                    </form>
                )}

                <div style={{ marginTop: '1.5rem', textAlign: 'center', color: '#7f8c8d' }}>
                    Đã nhớ mật khẩu?{' '}
                    <Link to="/login" style={{ color: '#3498db', textDecoration: 'none', fontWeight: '500' }}>
                        Đăng nhập
                    </Link>
                </div>
            </div>
        </div >
    );
};

export default ForgotPasswordPage;
