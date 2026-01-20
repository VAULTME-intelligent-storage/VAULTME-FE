import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import Button from '../components/Button';
import { Order } from '../../shared/types';

const OrderDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { token, user } = useContext(AuthContext);
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        if (id) {
            fetchOrder();
        }
    }, [id]);

    const fetchOrder = async () => {
        try {
            const response = await fetch(`http://localhost:5000/api/orders/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                setOrder(data);
            } else {
                navigate('/orders');
            }
        } catch (error) {
            console.error('Failed to fetch order:', error);
            navigate('/orders');
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (newStatus: Order['status']) => {
        setUpdating(true);

        try {
            const response = await fetch(`http://localhost:5000/api/orders/${id}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ status: newStatus })
            });

            if (response.ok) {
                const updated = await response.json();
                setOrder(updated);
                alert('Cập nhật trạng thái thành công');
            } else {
                const data = await response.json();
                alert(data.error || 'Cập nhật thất bại');
            }
        } catch (error) {
            alert('Có lỗi xảy ra. Vui lòng thử lại sau.');
        } finally {
            setUpdating(false);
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
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending': return '#f39c12';
            case 'confirmed': return '#3498db';
            case 'shipping': return '#9b59b6';
            case 'delivered': return '#27ae60';
            case 'cancelled': return '#e74c3c';
            default: return '#95a5a6';
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case 'pending': return 'Chờ xác nhận';
            case 'confirmed': return 'Đã xác nhận';
            case 'shipping': return 'Đang giao';
            case 'delivered': return 'Đã giao';
            case 'cancelled': return 'Đã hủy';
            default: return status;
        }
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem' }}>
                <p>Đang tải...</p>
            </div>
        );
    }

    if (!order) {
        return null;
    }

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
            <div style={{ marginBottom: '2rem' }}>
                <Button variant="secondary" onClick={() => navigate('/orders')}>
                    ← Quay lại
                </Button>
            </div>

            <div style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                padding: '2rem',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '2rem' }}>
                    <div>
                        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: '#2c3e50' }}>
                            Đơn hàng #{order.id.substring(0, 8)}
                        </h1>
                        <p style={{ color: '#7f8c8d' }}>{formatDate(order.createdAt)}</p>
                    </div>

                    <span style={{
                        backgroundColor: getStatusColor(order.status),
                        color: 'white',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '4px',
                        fontSize: '1.1rem',
                        fontWeight: 'bold'
                    }}>
                        {getStatusText(order.status)}
                    </span>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.3rem', marginBottom: '1rem', color: '#2c3e50' }}>
                        Sản phẩm
                    </h2>
                    {order.products.map((product, index) => (
                        <div
                            key={index}
                            style={{
                                padding: '1rem',
                                backgroundColor: '#f8f9fa',
                                borderRadius: '4px',
                                marginBottom: '0.5rem',
                                display: 'flex',
                                justifyContent: 'space-between'
                            }}
                        >
                            <div>
                                <div style={{ fontWeight: '500', marginBottom: '0.25rem' }}>{product.productName}</div>
                                <div style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>
                                    {formatPrice(product.price)} x {product.quantity}
                                </div>
                            </div>
                            <div style={{ fontWeight: 'bold', color: '#e74c3c' }}>
                                {formatPrice(product.subtotal)}
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.3rem', marginBottom: '1rem', color: '#2c3e50' }}>
                        Thông tin giao hàng
                    </h2>
                    <div style={{ backgroundColor: '#f8f9fa', padding: '1rem', borderRadius: '4px' }}>
                        <p style={{ marginBottom: '0.5rem' }}>
                            <strong>Địa chỉ:</strong> {order.deliveryAddress}
                        </p>
                        {order.notes && (
                            <p>
                                <strong>Ghi chú:</strong> {order.notes}
                            </p>
                        )}
                    </div>
                </div>

                <div style={{
                    borderTop: '2px solid #ecf0f1',
                    paddingTop: '1.5rem',
                    marginBottom: '2rem'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 'bold' }}>
                        <span>Tổng cộng:</span>
                        <span style={{ color: '#e74c3c' }}>{formatPrice(order.totalAmount)}</span>
                    </div>
                </div>

                {order.status !== 'cancelled' && order.status !== 'delivered' && (
                    <div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: '#2c3e50' }}>
                            Cập nhật trạng thái
                        </h3>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            {user?.role === 'staff' && order.status === 'pending' && (
                                <>
                                    <Button
                                        variant="success"
                                        onClick={() => updateStatus('confirmed')}
                                        disabled={updating}
                                    >
                                        Xác nhận đơn hàng
                                    </Button>
                                    <Button
                                        variant="danger"
                                        onClick={() => updateStatus('cancelled')}
                                        disabled={updating}
                                    >
                                        Hủy đơn hàng
                                    </Button>
                                </>
                            )}

                            {user?.role === 'staff' && order.status === 'confirmed' && (
                                <Button
                                    variant="primary"
                                    onClick={() => updateStatus('shipping')}
                                    disabled={updating}
                                >
                                    Bắt đầu giao hàng
                                </Button>
                            )}

                            {user?.role === 'staff' && order.status === 'shipping' && (
                                <Button
                                    variant="success"
                                    onClick={() => updateStatus('delivered')}
                                    disabled={updating}
                                >
                                    Đã giao hàng
                                </Button>
                            )}

                            {user?.role === 'user' && order.status === 'pending' && (
                                <Button
                                    variant="danger"
                                    onClick={() => updateStatus('cancelled')}
                                    disabled={updating}
                                >
                                    Hủy đơn hàng
                                </Button>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default OrderDetailPage;
