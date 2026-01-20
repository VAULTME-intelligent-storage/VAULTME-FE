import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import OrderCard from '../components/OrderCard';
import { Order } from '../../shared/types';

const OrdersPage: React.FC = () => {
    const navigate = useNavigate();
    const { token } = useContext(AuthContext);
    const [orders, setOrders] = useState<Order[]>([]);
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

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem' }}>
                <p>Đang tải đơn hàng...</p>
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div style={{ maxWidth: '800px', margin: '4rem auto', padding: '2rem', textAlign: 'center' }}>
                <div style={{
                    backgroundColor: 'white',
                    padding: '4rem 2rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📦</div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#2c3e50' }}>
                        Chưa có đơn hàng nào
                    </h2>
                    <p style={{ color: '#7f8c8d' }}>
                        Bạn chưa có đơn hàng nào. Hãy mua sắm ngay!
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#2c3e50' }}>
                Đơn hàng của bạn
            </h1>

            <div style={{ display: 'grid', gap: '1rem' }}>
                {orders.map(order => (
                    <OrderCard
                        key={order.id}
                        order={order}
                        onClick={() => navigate(`/orders/${order.id}`)}
                    />
                ))}
            </div>
        </div>
    );
};

export default OrdersPage;
