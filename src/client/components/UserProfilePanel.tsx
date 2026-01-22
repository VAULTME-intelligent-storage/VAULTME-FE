import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { CartContext } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';

const UserProfilePanel: React.FC = () => {
    const { user, logout, token } = useContext(AuthContext);
    const { cartItems } = useContext(CartContext);
    const navigate = useNavigate();
    const [unreadMessages, setUnreadMessages] = useState(0);

    useEffect(() => {
        if (user && token) {
            fetchUnreadMessages();
        }
    }, [user, token]);

    const fetchUnreadMessages = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/messages', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            if (response.ok) {
                const messages = await response.json();
                const unread = messages.filter((m: any) => !m.read).length;
                setUnreadMessages(unread);
            }
        } catch (error) {
            console.error('Failed to fetch unread messages:', error);
        }
    };

    if (!user || user.role !== 'user') return null;

    const cartTotal = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div style={{
            width: '280px',
            backgroundColor: 'white',
            padding: '1.5rem',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            height: 'fit-content',
            position: 'sticky',
            top: '2rem'
        }}>
            <div style={{ textAlign: 'center', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '2px solid #ecf0f1' }}>
                <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    backgroundColor: '#3498db',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    margin: '0 auto 1rem'
                }}>
                    {user.name.charAt(0).toUpperCase()}
                </div>
                <h3 style={{ margin: '0 0 0.5rem 0', color: '#2c3e50', fontSize: '1.2rem' }}>{user.name}</h3>
                <p style={{ margin: 0, color: '#7f8c8d', fontSize: '0.9rem' }}>{user.email}</p>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ margin: '0 0 1rem 0', color: '#2c3e50', fontSize: '1rem' }}>Thông tin</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.2rem' }}>📱</span>
                        <div>
                            <div style={{ fontSize: '0.8rem', color: '#7f8c8d' }}>Số điện thoại</div>
                            <div style={{ fontSize: '0.9rem', color: '#2c3e50' }}>{user.phone || 'Chưa cập nhật'}</div>
                        </div>
                    </div>
                    {user.address && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontSize: '1.2rem' }}>📍</span>
                            <div>
                                <div style={{ fontSize: '0.8rem', color: '#7f8c8d' }}>Địa chỉ</div>
                                <div style={{ fontSize: '0.9rem', color: '#2c3e50' }}>{user.address}</div>
                            </div>
                        </div>
                    )}
                    {cartTotal > 0 && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span style={{ fontSize: '1.2rem' }}>🛒</span>
                            <div>
                                <div style={{ fontSize: '0.8rem', color: '#7f8c8d' }}>Giỏ hàng</div>
                                <div style={{ fontSize: '0.9rem', color: '#2c3e50' }}>
                                    {`${cartTotal} sản phẩm`}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <button
                    onClick={() => navigate('/cart')}
                    style={{
                        padding: '0.75rem',
                        backgroundColor: '#3498db',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.95rem',
                        fontWeight: '500',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem'
                    }}
                >
                    🛒 Giỏ hàng
                    {cartTotal > 0 && (
                        <span style={{
                            backgroundColor: '#e74c3c',
                            borderRadius: '12px',
                            padding: '2px 8px',
                            fontSize: '0.8rem'
                        }}>
                            {cartTotal}
                        </span>
                    )}
                </button>
                <button
                    onClick={() => navigate('/orders')}
                    style={{
                        padding: '0.75rem',
                        backgroundColor: '#2ecc71',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.95rem',
                        fontWeight: '500'
                    }}
                >
                    📦 Đơn hàng của tôi
                </button>
                <button
                    onClick={() => navigate('/messages')}
                    style={{
                        padding: '0.75rem',
                        backgroundColor: '#9b59b6',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.95rem',
                        fontWeight: '500',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem'
                    }}
                >
                    💬 Tin nhắn
                    {unreadMessages > 0 && (
                        <span style={{
                            backgroundColor: '#e74c3c',
                            borderRadius: '12px',
                            padding: '2px 8px',
                            fontSize: '0.8rem'
                        }}>
                            {unreadMessages}
                        </span>
                    )}
                </button>
                <button
                    onClick={logout}
                    style={{
                        padding: '0.75rem',
                        backgroundColor: '#e74c3c',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.95rem',
                        fontWeight: '500',
                        marginTop: '0.5rem'
                    }}
                >
                    🚪 Đăng xuất
                </button>
            </div>
        </div>
    );
};

export default UserProfilePanel;
