import React, { useContext } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { CartContext } from '../contexts/CartContext';
import UserProfilePanel from './UserProfilePanel';
import SearchBar from './SearchBar';
import { PAGE_BACKGROUND_COLOR } from '../../shared/constants';

const Layout: React.FC = () => {
    const { user, logout } = useContext(AuthContext);
    const { cartItems } = useContext(CartContext);

    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: PAGE_BACKGROUND_COLOR }}>
            <header style={{
                background: 'linear-gradient(135deg, #667eea 0%, #e2df15 100%)', // header color
                color: '#f0f0f0',
                padding: '1rem 2rem',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                position: 'sticky',
                top: 0,
                zIndex: 1000,
                borderBottom: '3px solid #ff6b6b'
            }}>
                <nav style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    maxWidth: user?.role === 'user' ? '1400px' : '1200px',
                    margin: '0 auto'
                }}>
                    <Link to="/" style={{
                        color: '#f0f0f0',
                        textDecoration: 'none',
                        fontSize: '1.8rem',
                        fontWeight: '600',
                        letterSpacing: '-0.02em'
                    }}>
                        MaterialHub
                    </Link>

                    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                        <Link to="/products" style={{
                            color: '#f0f0f0',
                            textDecoration: 'none',
                            fontSize: '1rem',
                            fontWeight: '500',
                            transition: 'all 0.3s ease',
                            position: 'relative',
                            padding: '0.5rem 1rem',
                            borderRadius: '8px',
                            margin: '0 0.5rem'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.color = '#ffffff';
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.color = '#f0f0f0';
                                e.currentTarget.style.background = 'transparent';
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            Sản Phẩm
                        </Link>

                        <Link to="/suppliers" style={{
                            color: '#f0f0f0',
                            textDecoration: 'none',
                            fontSize: '1rem',
                            fontWeight: '500',
                            transition: 'all 0.3s ease',
                            position: 'relative',
                            padding: '0.5rem 1rem',
                            borderRadius: '8px',
                            margin: '0 0.5rem'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.color = '#ffffff';
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.color = '#f0f0f0';
                                e.currentTarget.style.background = 'transparent';
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            Nhà Cung Cấp
                        </Link>

                        <Link to="/articles" style={{
                            color: '#f0f0f0',
                            textDecoration: 'none',
                            fontSize: '1rem',
                            fontWeight: '500',
                            transition: 'all 0.3s ease',
                            position: 'relative',
                            padding: '0.5rem 1rem',
                            borderRadius: '8px',
                            margin: '0 0.5rem'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.color = '#ffffff';
                                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.color = '#f0f0f0';
                                e.currentTarget.style.background = 'transparent';
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            Tạp Chí
                        </Link>

                        {!user && (
                            <Link to="/login" style={{
                                color: '#f0f0f0',
                                textDecoration: 'none',
                                fontSize: '1rem',
                                fontWeight: '500',
                                transition: 'all 0.3s ease',
                                position: 'relative',
                                padding: '0.5rem 1rem',
                                borderRadius: '8px',
                                margin: '0 0.5rem',
                                background: 'linear-gradient(45deg, #ff6b6b, #ee5a24)',
                                boxShadow: '0 2px 4px rgba(255, 107, 107, 0.3)'
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.color = '#ffffff';
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = '0 6px 12px rgba(255, 107, 107, 0.4)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.color = '#f0f0f0';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 2px 4px rgba(255, 107, 107, 0.3)';
                                }}
                            >
                                Đăng Kí/Đăng Nhập
                            </Link>
                        )}

                        {user && (
                            <button
                                onClick={logout}
                                style={{
                                    backgroundColor: 'transparent',
                                    border: 'none',
                                    color: '#f0f0f0',
                                    cursor: 'pointer',
                                    fontSize: '1rem',
                                    fontWeight: '500',
                                    transition: 'all 0.3s ease',
                                    position: 'relative',
                                    padding: '0.5rem 1rem',
                                    borderRadius: '8px',
                                    margin: '0 0.5rem',
                                    background: 'linear-gradient(45deg, #ff6b6b, #ee5a24)',
                                    boxShadow: '0 2px 4px rgba(255, 107, 107, 0.3)'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.color = '#ffffff';
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = '0 6px 12px rgba(255, 107, 107, 0.4)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.color = '#f0f0f0';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 2px 4px rgba(255, 107, 107, 0.3)';
                                }}
                            >
                                Đăng Xuất
                            </button>
                        )}

                        {user?.role === 'admin' && (
                            <Link to="/admin" style={{
                                color: '#f0f0f0',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                backgroundColor: '#606060',
                                padding: '0.5rem 1rem',
                                borderRadius: '4px',
                                transition: 'background-color 0.3s'
                            }}
                                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#707070'}
                                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#606060'}
                            >
                                Admin
                            </Link>
                        )}

                        {user?.role === 'staff' && (
                            <Link to="/staff" style={{
                                color: '#f0f0f0',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '600',
                                backgroundColor: '#606060',
                                padding: '0.5rem 1rem',
                                borderRadius: '4px',
                                transition: 'background-color 0.3s'
                            }}
                                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#707070'}
                                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#606060'}
                            >
                                Staff
                            </Link>
                        )}

                        {user?.role === 'user' && (
                            <>
                                <Link to="/messages" style={{
                                    color: '#f0f0f0',
                                    textDecoration: 'none',
                                    fontSize: '1rem',
                                    fontWeight: '500',
                                    transition: 'color 0.3s'
                                }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = '#ffffff'}
                                    onMouseLeave={(e) => e.currentTarget.style.color = '#f0f0f0'}
                                >
                                    Tin Nhắn
                                </Link>
                                <span style={{
                                    backgroundColor: '#e74c3c',
                                    color: 'white',
                                    borderRadius: '50%',
                                    padding: '0.2rem 0.5rem',
                                    fontSize: '0.8rem',
                                    fontWeight: 'bold'
                                }}>
                                    0
                                </span>
                            </>
                        )}
                    </div>
                </nav>
            </header>

            <main style={{ flex: 1, backgroundColor: PAGE_BACKGROUND_COLOR }}>
                {user?.role === 'user' ? (
                    <div style={{ display: 'flex', maxWidth: '1400px', margin: '0 auto', padding: '2rem', gap: '2rem' }}>
                        <div style={{ flex: 1 }}>
                            <Outlet />
                        </div>
                        <UserProfilePanel />
                    </div>
                ) : (
                    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
                        <Outlet />
                    </div>
                )}
            </main>

            <footer style={{
                backgroundColor: '#404040',
                color: '#f0f0f0',
                padding: '3rem 2rem',
                textAlign: 'center'
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
                        <div>
                            <h4 style={{ marginBottom: '1rem', color: '#ffffff' }}>Explore</h4>
                            <Link to="/products" style={{ color: '#f0f0f0', textDecoration: 'none', display: 'block', marginBottom: '0.5rem' }}>Products</Link>
                            <Link to="/suppliers" style={{ color: '#f0f0f0', textDecoration: 'none', display: 'block', marginBottom: '0.5rem' }}>Suppliers</Link>
                            <Link to="/articles" style={{ color: '#f0f0f0', textDecoration: 'none', display: 'block' }}>Magazine</Link>
                        </div>
                        <div>
                            <h4 style={{ marginBottom: '1rem', color: '#ffffff' }}>Chuyên Gia</h4>
                            <Link to="/register" style={{ color: '#f0f0f0', textDecoration: 'none', display: 'block', marginBottom: '0.5rem' }}>Đăng Ký Bán Hàng</Link>
                            <Link to="/login" style={{ color: '#f0f0f0', textDecoration: 'none', display: 'block' }}>Đăng Nhập</Link>
                        </div>
                        <div>
                            <h4 style={{ marginBottom: '1rem', color: '#ffffff' }}>Về Chúng Tôi</h4>
                            <p style={{ fontSize: '0.9rem', opacity: 0.8, margin: 0 }}>
                                Kết nối nhà thầu và nhà cung cấp cho vật liệu xây dựng chất lượng.
                            </p>
                        </div>
                    </div>
                    <div style={{ borderTop: '1px solid #606060', paddingTop: '2rem', fontSize: '0.9rem', opacity: 0.8 }}>
                        <p>&copy; 2026 MaterialHub. Tất cả quyền được bảo lưu.</p>
                        <div style={{ marginTop: '1rem' }}>
                            <Link to="/privacy" style={{ color: '#f0f0f0', textDecoration: 'none', margin: '0 1rem' }}>Chính Sách Bảo Mật</Link>
                            <Link to="/terms" style={{ color: '#f0f0f0', textDecoration: 'none', margin: '0 1rem' }}>Điều Khoản Sử Dụng</Link>
                            <Link to="/contact" style={{ color: '#f0f0f0', textDecoration: 'none', margin: '0 1rem' }}>Liên Hệ</Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
