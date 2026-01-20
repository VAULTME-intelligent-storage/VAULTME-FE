import React from 'react';
import { Order } from '../../shared/types';

interface OrderCardProps {
    order: Order;
    onClick: () => void;
}

const OrderCard: React.FC<OrderCardProps> = ({ order, onClick }) => {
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

    return (
        <div
            onClick={onClick}
            style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                padding: '1.5rem',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                cursor: 'pointer',
                transition: 'box-shadow 0.2s'
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div>
                    <h3 style={{ fontSize: '1rem', color: '#7f8c8d', marginBottom: '0.25rem' }}>
                        Mã đơn hàng: {order.id.substring(0, 8)}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: '#95a5a6' }}>
                        {formatDate(order.createdAt)}
                    </p>
                </div>

                <span style={{
                    backgroundColor: getStatusColor(order.status),
                    color: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '4px',
                    fontSize: '0.9rem',
                    height: 'fit-content'
                }}>
                    {getStatusText(order.status)}
                </span>
            </div>

            <div style={{ marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.9rem', color: '#7f8c8d', marginBottom: '0.5rem' }}>
                    Sản phẩm: {order.products.length} mặt hàng
                </p>
                <div style={{ fontSize: '0.85rem', color: '#95a5a6' }}>
                    {order.products.slice(0, 2).map((p, i) => (
                        <div key={i}>• {p.productName} x {p.quantity}</div>
                    ))}
                    {order.products.length > 2 && (
                        <div>• và {order.products.length - 2} sản phẩm khác...</div>
                    )}
                </div>
            </div>

            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '1rem',
                borderTop: '1px solid #ecf0f1'
            }}>
                <span style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>Tổng cộng:</span>
                <span style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#e74c3c' }}>
                    {formatPrice(order.totalAmount)}
                </span>
            </div>
        </div>
    );
};

export default OrderCard;
