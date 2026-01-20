import React, { useContext } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { CartContext } from '../contexts/CartContext';
import UserProfilePanel from './UserProfilePanel';

const Layout: React.FC = () => {
    const { user, logout } = useContext(AuthContext);
    const { cartItems } = useContext(CartContext);

    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <header style={{
                backgroundColor: '#2c3e50',
                color: 'white',
                padding: '1rem 2rem',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: user?.role === 'user' ? '1400px' : '1200px', margin: '0 auto' }}>
                    <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '1.5rem', fontWeight: 'bold' }}>
                        Vật Liệu Xây Dựng
                    </Link>

                    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                        <Link to="/products" style={{ color: 'white', textDecoration: 'none' }}>Sản phẩm</Link>

                        {user ? (
                            <>
                                {user.role === 'admin' && (
                                    <>
                                        <Link to="/admin" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
                                            🛡️ Admin Dashboard
                                        </Link>
                                    </>
                                )}

                                {user.role === 'staff' && (
                                    <>
                                        <Link to="/staff" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
                                            👔 Staff Dashboard
                                        </Link>
                                    </>
                                )}

                                {user.role === 'user' && (
                                    <>
                                        <Link to="/messages" style={{ color: 'white', textDecoration: 'none' }}>Tin nhắn</Link>
                                    </>
                                )}

                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                    {(user.role === 'admin' || user.role === 'staff') && (
                                        <>
                                            <span>{user.name} ({
                                                user.role === 'admin' ? 'Admin' : 'Staff'
                                            })</span>
                                            <button
                                                onClick={logout}
                                                style={{
                                                    backgroundColor: '#e74c3c',
                                                    color: 'white',
                                                    border: 'none',
                                                    padding: '0.5rem 1rem',
                                                    borderRadius: '4px',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                Đăng xuất
                                            </button>
                                        </>
                                    )}
                                </div>
                            </>
                        ) : (
                            <>
                                <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Đăng nhập</Link>
                                <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>Đăng ký</Link>
                            </>
                        )}
                    </div>
                </nav>
            </header>

            <main style={{ flex: 1, backgroundColor: '#ecf0f1' }}>
                {user?.role === 'user' ? (
                    <div style={{ display: 'flex', maxWidth: '1400px', margin: '0 auto', padding: '2rem', gap: '2rem' }}>
                        <div style={{ flex: 1 }}>
                            <Outlet />
                        </div>
                        <UserProfilePanel />
                    </div>
                ) : (
                    <Outlet />
                )}
            </main>

            <footer style={{
                backgroundColor: '#34495e',
                color: 'white',
                padding: '2rem',
                textAlign: 'center'
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <p>&copy; 2026 Sàn Vật Liệu Xây Dựng. All rights reserved.</p>
                    <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', opacity: 0.8 }}>
                        Kết nối người mua và người bán vật liệu xây dựng
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
