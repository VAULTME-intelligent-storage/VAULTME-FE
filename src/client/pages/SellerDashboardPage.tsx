import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Order } from '../../shared/types';

const SellerDashboardPage: React.FC = () => {
    const { token } = useContext(AuthContext);
    const [stats, setStats] = useState({
        totalOrders: 0,
        pendingOrders: 0,
        totalRevenue: 0
    });
    const [recentOrders, setRecentOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/orders', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.ok) {
                const orders: Order[] = await response.json();

                const totalRevenue = orders
                    .filter(o => o.status === 'delivered')
                    .reduce((sum, o) => sum + o.totalAmount, 0);

                setStats({
                    totalOrders: orders.length,
                    pendingOrders: orders.filter(o => o.status === 'pending').length,
                    totalRevenue
                });

                setRecentOrders(orders.slice(0, 5));
            }
        } catch (error) {
            console.error('Failed to fetch data:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price);
    };

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('vi-VN', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem' }}>
                <p>Đang tải...</p>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#2c3e50' }}>
                Dashboard
            </h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div style={{
                    backgroundColor: 'white',
                    padding: '2rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    <div style={{ fontSize: '0.9rem', color: '#7f8c8d', marginBottom: '0.5rem' }}>
                        Tổng đơn hàng
                    </div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#3498db' }}>
                        {stats.totalOrders}
                    </div>
                </div>

                <div style={{
                    backgroundColor: 'white',
                    padding: '2rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    <div style={{ fontSize: '0.9rem', color: '#7f8c8d', marginBottom: '0.5rem' }}>
                        Đơn chờ xác nhận
                    </div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#f39c12' }}>
                        {stats.pendingOrders}
                    </div>
                </div>

                <div style={{
                    backgroundColor: 'white',
                    padding: '2rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    <div style={{ fontSize: '0.9rem', color: '#7f8c8d', marginBottom: '0.5rem' }}>
                        Doanh thu
                    </div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#27ae60' }}>
                        {formatPrice(stats.totalRevenue)}
                    </div>
                </div>
            </div>

            <div style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                padding: '2rem',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#2c3e50' }}>
                    Đơn hàng gần đây
                </h2>

                {recentOrders.length === 0 ? (
                    <p style={{ color: '#7f8c8d', textAlign: 'center', padding: '2rem' }}>
                        Chưa có đơn hàng nào
                    </p>
                ) : (
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid #ecf0f1' }}>
                                    <th style={{ padding: '1rem', textAlign: 'left', color: '#7f8c8d', fontWeight: '500' }}>Mã đơn</th>
                                    <th style={{ padding: '1rem', textAlign: 'left', color: '#7f8c8d', fontWeight: '500' }}>Thời gian</th>
                                    <th style={{ padding: '1rem', textAlign: 'left', color: '#7f8c8d', fontWeight: '500' }}>Sản phẩm</th>
                                    <th style={{ padding: '1rem', textAlign: 'right', color: '#7f8c8d', fontWeight: '500' }}>Tổng tiền</th>
                                    <th style={{ padding: '1rem', textAlign: 'center', color: '#7f8c8d', fontWeight: '500' }}>Trạng thái</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentOrders.map(order => (
                                    <tr key={order.id} style={{ borderBottom: '1px solid #ecf0f1' }}>
                                        <td style={{ padding: '1rem' }}>{order.id.substring(0, 8)}</td>
                                        <td style={{ padding: '1rem', color: '#7f8c8d', fontSize: '0.9rem' }}>
                                            {formatDate(order.createdAt)}
                                        </td>
                                        <td style={{ padding: '1rem' }}>{order.products.length} mặt hàng</td>
                                        <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 'bold', color: '#e74c3c' }}>
                                            {formatPrice(order.totalAmount)}
                                        </td>
                                        <td style={{ padding: '1rem', textAlign: 'center' }}>
                                            <span style={{
                                                backgroundColor: order.status === 'pending' ? '#f39c12' : '#27ae60',
                                                color: 'white',
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: '4px',
                                                fontSize: '0.85rem'
                                            }}>
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SellerDashboardPage;
