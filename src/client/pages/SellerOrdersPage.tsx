import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import OrderCard from '../components/OrderCard';
import { Order } from '../../shared/types';

const SellerOrdersPage: React.FC = () => {
    const navigate = useNavigate();
    const { token } = useContext(AuthContext);
    const [orders, setOrders] = useState<Order[]>([]);
    const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'shipping'>('all');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/orders', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                setOrders(data);
            }
        } catch (error) {
            console.error('Failed to fetch orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredOrders = filter === 'all'
        ? orders
        : orders.filter(o => o.status === filter);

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
                Quản lý đơn hàng
            </h1>

            <div style={{
                backgroundColor: 'white',
                padding: '1rem',
                borderRadius: '8px',
                marginBottom: '2rem',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                display: 'flex',
                gap: '1rem'
            }}>
                {[
                    { value: 'all', label: 'Tất cả' },
                    { value: 'pending', label: 'Chờ xác nhận' },
                    { value: 'confirmed', label: 'Đã xác nhận' },
                    { value: 'shipping', label: 'Đang giao' }
                ].map(item => (
                    <button
                        key={item.value}
                        onClick={() => setFilter(item.value as any)}
                        style={{
                            backgroundColor: filter === item.value ? '#3498db' : 'white',
                            color: filter === item.value ? 'white' : '#7f8c8d',
                            border: `1px solid ${filter === item.value ? '#3498db' : '#bdc3c7'}`,
                            padding: '0.75rem 1.5rem',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '1rem',
                            transition: 'all 0.2s'
                        }}
                    >
                        {item.label}
                    </button>
                ))}
            </div>

            {filteredOrders.length === 0 ? (
                <div style={{
                    backgroundColor: 'white',
                    padding: '4rem 2rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    textAlign: 'center'
                }}>
                    <p style={{ fontSize: '1.2rem', color: '#7f8c8d' }}>
                        Không có đơn hàng nào
                    </p>
                </div>
            ) : (
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {filteredOrders.map(order => (
                        <OrderCard
                            key={order.id}
                            order={order}
                            onClick={() => navigate(`/orders/${order.id}`)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default SellerOrdersPage;
