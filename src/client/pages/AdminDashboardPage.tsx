import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { User, Product, Order } from '../../shared/types';
import Button from '../components/Button';

const AdminDashboardPage: React.FC = () => {
    const { user, token } = useContext(AuthContext);
    const [users, setUsers] = useState<User[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [activeTab, setActiveTab] = useState<'users' | 'products' | 'orders' | 'stats'>('stats');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (activeTab !== 'stats') {
            fetchData();
        }
    }, [activeTab]);

    const fetchData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'users') {
                const response = await fetch('http://localhost:5000/api/auth/users', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    setUsers(data);
                }
            } else if (activeTab === 'products') {
                const response = await fetch('http://localhost:5000/api/products');
                if (response.ok) {
                    const data = await response.json();
                    setProducts(data);
                }
            } else if (activeTab === 'orders') {
                const response = await fetch('http://localhost:5000/api/orders', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    setOrders(data);
                }
            }
        } catch (error) {
            console.error('Failed to fetch data:', error);
        } finally {
            setLoading(false);
        }
    };

    const deleteUser = async (userId: string) => {
        if (!confirm('Bạn có chắc muốn xóa người dùng này?')) return;

        try {
            const response = await fetch(`http://localhost:5000/api/auth/users/${userId}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.ok) {
                setUsers(users.filter(u => u.id !== userId));
            }
        } catch (error) {
            console.error('Failed to delete user:', error);
        }
    };

    const deleteProduct = async (productId: string) => {
        if (!confirm('Bạn có chắc muốn xóa sản phẩm này?')) return;

        try {
            const response = await fetch(`http://localhost:5000/api/products/${productId}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` }
            });
            if (response.ok) {
                setProducts(products.filter(p => p.id !== productId));
            }
        } catch (error) {
            console.error('Failed to delete product:', error);
        }
    };

    const tabStyle = (tab: string) => ({
        padding: '1rem 2rem',
        backgroundColor: activeTab === tab ? '#3498db' : '#ecf0f1',
        color: activeTab === tab ? 'white' : '#2c3e50',
        border: 'none',
        cursor: 'pointer',
        fontSize: '1rem',
        fontWeight: '500',
        transition: 'all 0.3s'
    });

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#ecf0f1' }}>
            <div style={{
                width: '250px',
                backgroundColor: '#2c3e50',
                color: 'white',
                padding: '2rem 1rem',
                position: 'sticky',
                top: 0,
                height: '100vh',
                overflowY: 'auto'
            }}>
                <div style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🛡️ Admin</h2>
                    <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>Quản lý hệ thống</p>
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <button
                        onClick={() => setActiveTab('stats')}
                        style={{
                            padding: '1rem',
                            backgroundColor: activeTab === 'stats' ? '#3498db' : 'transparent',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontSize: '1rem',
                            transition: 'all 0.3s'
                        }}
                    >
                        📊 Thống kê
                    </button>
                    <button
                        onClick={() => setActiveTab('users')}
                        style={{
                            padding: '1rem',
                            backgroundColor: activeTab === 'users' ? '#3498db' : 'transparent',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontSize: '1rem',
                            transition: 'all 0.3s'
                        }}
                    >
                        👥 Người dùng
                    </button>
                    <button
                        onClick={() => setActiveTab('products')}
                        style={{
                            padding: '1rem',
                            backgroundColor: activeTab === 'products' ? '#3498db' : 'transparent',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontSize: '1rem',
                            transition: 'all 0.3s'
                        }}
                    >
                        📦 Sản phẩm
                    </button>
                    <button
                        onClick={() => setActiveTab('orders')}
                        style={{
                            padding: '1rem',
                            backgroundColor: activeTab === 'orders' ? '#3498db' : 'transparent',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontSize: '1rem',
                            transition: 'all 0.3s'
                        }}
                    >
                        🛒 Đơn hàng
                    </button>
                </nav>
            </div>

            <div style={{ marginLeft: '250px', flex: 1, padding: '2rem' }}>

                {activeTab === 'stats' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                        <div style={{ backgroundColor: '#3498db', color: 'white', padding: '2rem', borderRadius: '8px' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>👥</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{users.length || 0}</div>
                            <div style={{ fontSize: '1.1rem', opacity: 0.9 }}>Tổng người dùng</div>
                        </div>
                        <div style={{ backgroundColor: '#2ecc71', color: 'white', padding: '2rem', borderRadius: '8px' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>📦</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{products.length || 0}</div>
                            <div style={{ fontSize: '1.1rem', opacity: 0.9 }}>Tổng sản phẩm</div>
                        </div>
                        <div style={{ backgroundColor: '#e74c3c', color: 'white', padding: '2rem', borderRadius: '8px' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🛒</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{orders.length || 0}</div>
                            <div style={{ fontSize: '1.1rem', opacity: 0.9 }}>Tổng đơn hàng</div>
                        </div>
                        <div style={{ backgroundColor: '#f39c12', color: 'white', padding: '2rem', borderRadius: '8px' }}>
                            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>💰</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
                                {orders.reduce((sum, o) => sum + o.totalAmount, 0).toLocaleString()}đ
                            </div>
                            <div style={{ fontSize: '1.1rem', opacity: 0.9 }}>Tổng doanh thu</div>
                        </div>
                    </div>
                )}

                {activeTab === 'users' && (
                    <div>
                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '3rem', color: '#7f8c8d' }}>Đang tải...</div>
                        ) : (
                            <div style={{ backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <thead>
                                        <tr style={{ backgroundColor: '#ecf0f1' }}>
                                            <th style={{ padding: '1rem', textAlign: 'left' }}>Tên</th>
                                            <th style={{ padding: '1rem', textAlign: 'left' }}>Email</th>
                                            <th style={{ padding: '1rem', textAlign: 'left' }}>Số điện thoại</th>
                                            <th style={{ padding: '1rem', textAlign: 'left' }}>Vai trò</th>
                                            <th style={{ padding: '1rem', textAlign: 'left' }}>Ngày tạo</th>
                                            <th style={{ padding: '1rem', textAlign: 'center' }}>Thao tác</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users.map((u, idx) => (
                                            <tr key={u.id} style={{ borderBottom: '1px solid #ecf0f1', backgroundColor: idx % 2 === 0 ? 'white' : '#f9f9f9' }}>
                                                <td style={{ padding: '1rem' }}>{u.name}</td>
                                                <td style={{ padding: '1rem' }}>{u.email}</td>
                                                <td style={{ padding: '1rem' }}>{u.phone}</td>
                                                <td style={{ padding: '1rem' }}>
                                                    <span style={{
                                                        padding: '0.25rem 0.75rem',
                                                        borderRadius: '12px',
                                                        fontSize: '0.85rem',
                                                        backgroundColor: u.role === 'admin' ? '#e74c3c' : u.role === 'staff' ? '#3498db' : u.role === 'user' ? '#2ecc71' : '#95a5a6',
                                                        color: 'white'
                                                    }}>
                                                        {u.role === 'admin' ? 'Admin' : u.role === 'staff' ? 'Nhân viên' : u.role === 'user' ? 'Người mua' : 'Khách'}
                                                    </span>
                                                </td>
                                                <td style={{ padding: '1rem' }}>{new Date(u.createdAt).toLocaleDateString('vi-VN')}</td>
                                                <td style={{ padding: '1rem', textAlign: 'center' }}>
                                                    <button
                                                        onClick={() => deleteUser(u.id)}
                                                        disabled={u.id === user?.id}
                                                        style={{
                                                            padding: '0.5rem 1rem',
                                                            backgroundColor: u.id === user?.id ? '#bdc3c7' : '#e74c3c',
                                                            color: 'white',
                                                            border: 'none',
                                                            borderRadius: '4px',
                                                            cursor: u.id === user?.id ? 'not-allowed' : 'pointer',
                                                            fontSize: '0.9rem'
                                                        }}
                                                    >
                                                        Xóa
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'products' && (
                    <div>
                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '3rem', color: '#7f8c8d' }}>Đang tải...</div>
                        ) : (
                            <div style={{ display: 'grid', gap: '1rem' }}>
                                {products.map(product => (
                                    <div key={product.id} style={{
                                        backgroundColor: 'white',
                                        padding: '1.5rem',
                                        borderRadius: '8px',
                                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}>
                                        <div style={{ flex: 1 }}>
                                            <h3 style={{ margin: '0 0 0.5rem 0', color: '#2c3e50' }}>{product.name}</h3>
                                            <p style={{ margin: '0 0 0.5rem 0', color: '#7f8c8d', fontSize: '0.9rem' }}>
                                                {product.category} | Giá: {product.price.toLocaleString()}đ/{product.unit}
                                            </p>
                                            <p style={{ margin: 0, color: '#7f8c8d', fontSize: '0.9rem' }}>
                                                Kho: {product.stock} {product.unit}
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => deleteProduct(product.id)}
                                            style={{
                                                padding: '0.75rem 1.5rem',
                                                backgroundColor: '#e74c3c',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '4px',
                                                cursor: 'pointer',
                                                fontSize: '0.9rem'
                                            }}
                                        >
                                            Xóa sản phẩm
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'orders' && (
                    <div>
                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '3rem', color: '#7f8c8d' }}>Đang tải...</div>
                        ) : (
                            <div style={{ display: 'grid', gap: '1rem' }}>
                                {orders.map(order => (
                                    <div key={order.id} style={{
                                        backgroundColor: 'white',
                                        padding: '1.5rem',
                                        borderRadius: '8px',
                                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                            <div>
                                                <h3 style={{ margin: '0 0 0.5rem 0', color: '#2c3e50' }}>Đơn hàng #{order.id.slice(0, 8)}</h3>
                                                <p style={{ margin: 0, color: '#7f8c8d', fontSize: '0.9rem' }}>
                                                    {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                                                </p>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2c3e50' }}>
                                                    {order.totalAmount.toLocaleString()}đ
                                                </div>
                                                <span style={{
                                                    padding: '0.25rem 0.75rem',
                                                    borderRadius: '12px',
                                                    fontSize: '0.85rem',
                                                    backgroundColor: order.status === 'delivered' ? '#2ecc71' : order.status === 'cancelled' ? '#e74c3c' : '#f39c12',
                                                    color: 'white'
                                                }}>
                                                    {order.status === 'pending' ? 'Chờ xử lý' : order.status === 'confirmed' ? 'Đã xác nhận' : order.status === 'shipping' ? 'Đang giao' : order.status === 'delivered' ? 'Đã giao' : 'Đã hủy'}
                                                </span>
                                            </div>
                                        </div>
                                        <div style={{ borderTop: '1px solid #ecf0f1', paddingTop: '1rem' }}>
                                            <p style={{ margin: 0, color: '#7f8c8d', fontSize: '0.9rem' }}>
                                                Địa chỉ: {order.deliveryAddress}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboardPage;
