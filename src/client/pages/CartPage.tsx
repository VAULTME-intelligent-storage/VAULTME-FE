import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { CartContext } from '../contexts/CartContext';
import Button from '../components/Button';
import Input from '../components/Input';
import { Product } from '../../shared/types';

interface CartItemWithProduct {
    productId: string;
    quantity: number;
    product?: Product;
}

const CartPage: React.FC = () => {
    const navigate = useNavigate();
    const { token } = useContext(AuthContext);
    const { cartItems, updateCartItem, removeFromCart, clearCart } = useContext(CartContext);
    const [itemsWithProducts, setItemsWithProducts] = useState<CartItemWithProduct[]>([]);
    const [deliveryAddress, setDeliveryAddress] = useState('');
    const [notes, setNotes] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadProductDetails();
    }, [cartItems]);

    const loadProductDetails = async () => {
        const items: CartItemWithProduct[] = [];

        for (const item of cartItems) {
            try {
                const response = await fetch(`http://localhost:5000/api/products/${item.productId}`);
                if (response.ok) {
                    const product = await response.json();
                    items.push({ ...item, product });
                }
            } catch (error) {
                console.error('Failed to load product:', error);
            }
        }

        setItemsWithProducts(items);
    };

    const calculateTotal = () => {
        return itemsWithProducts.reduce((sum, item) => {
            if (item.product) {
                return sum + (item.product.price * item.quantity);
            }
            return sum;
        }, 0);
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price);
    };

    const handleCheckout = async () => {
        if (!deliveryAddress.trim()) {
            alert('Vui lòng nhập địa chỉ giao hàng');
            return;
        }

        setLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    products: cartItems,
                    deliveryAddress,
                    notes: notes || undefined
                })
            });

            if (response.ok) {
                clearCart();
                alert('Đặt hàng thành công!');
                navigate('/orders');
            } else {
                const data = await response.json();
                alert(data.error || 'Đặt hàng thất bại');
            }
        } catch (error) {
            alert('Có lỗi xảy ra. Vui lòng thử lại sau.');
        } finally {
            setLoading(false);
        }
    };

    if (itemsWithProducts.length === 0) {
        return (
            <div style={{ maxWidth: '800px', margin: '4rem auto', padding: '2rem', textAlign: 'center' }}>
                <div style={{
                    backgroundColor: 'white',
                    padding: '4rem 2rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛒</div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#2c3e50' }}>
                        Giỏ hàng trống
                    </h2>
                    <p style={{ color: '#7f8c8d', marginBottom: '2rem' }}>
                        Hãy thêm sản phẩm vào giỏ hàng để tiếp tục mua sắm
                    </p>
                    <Button onClick={() => navigate('/products')}>
                        Khám phá sản phẩm
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#2c3e50' }}>
                Giỏ hàng của bạn
            </h1>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div>
                    {itemsWithProducts.map(item => item.product && (
                        <div
                            key={item.productId}
                            style={{
                                backgroundColor: 'white',
                                borderRadius: '8px',
                                padding: '1.5rem',
                                marginBottom: '1rem',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                                display: 'flex',
                                gap: '1rem'
                            }}
                        >
                            <div style={{
                                width: '100px',
                                height: '100px',
                                backgroundColor: '#ecf0f1',
                                borderRadius: '4px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0
                            }}>
                                {item.product.images && item.product.images.length > 0 ? (
                                    <img
                                        src={item.product.images[0]}
                                        alt={item.product.name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }}
                                    />
                                ) : (
                                    <div style={{ fontSize: '2rem', color: '#95a5a6' }}>📦</div>
                                )}
                            </div>

                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: '#2c3e50' }}>
                                    {item.product.name}
                                </h3>
                                <p style={{ color: '#7f8c8d', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                                    {formatPrice(item.product.price)}/{item.product.unit}
                                </p>

                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '1rem' }}>
                                    <input
                                        type="number"
                                        value={item.quantity}
                                        onChange={(e) => updateCartItem(item.productId, parseInt(e.target.value) || 0)}
                                        min="1"
                                        max={item.product.stock}
                                        style={{
                                            width: '80px',
                                            padding: '0.5rem',
                                            border: '1px solid #bdc3c7',
                                            borderRadius: '4px'
                                        }}
                                    />
                                    <span style={{ color: '#7f8c8d' }}>
                                        Tồn kho: {item.product.stock}
                                    </span>
                                </div>
                            </div>

                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#e74c3c', marginBottom: '1rem' }}>
                                    {formatPrice(item.product.price * item.quantity)}
                                </div>
                                <Button variant="danger" onClick={() => removeFromCart(item.productId)}>
                                    Xóa
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>

                <div>
                    <div style={{
                        backgroundColor: 'white',
                        borderRadius: '8px',
                        padding: '1.5rem',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                        position: 'sticky',
                        top: '2rem'
                    }}>
                        <h2 style={{ fontSize: '1.3rem', marginBottom: '1.5rem', color: '#2c3e50' }}>
                            Thông tin đơn hàng
                        </h2>

                        <Input
                            type="text"
                            value={deliveryAddress}
                            onChange={setDeliveryAddress}
                            label="Địa chỉ giao hàng"
                            placeholder="Nhập địa chỉ giao hàng"
                            required
                        />

                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '0.5rem',
                                fontWeight: '500',
                                color: '#2c3e50'
                            }}>
                                Ghi chú
                            </label>
                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                placeholder="Ghi chú cho đơn hàng..."
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    border: '1px solid #bdc3c7',
                                    borderRadius: '4px',
                                    fontSize: '1rem',
                                    minHeight: '80px',
                                    resize: 'vertical'
                                }}
                            />
                        </div>

                        <div style={{
                            borderTop: '1px solid #ecf0f1',
                            paddingTop: '1rem',
                            marginTop: '1rem'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ color: '#7f8c8d' }}>Tạm tính:</span>
                                <span style={{ fontWeight: '500' }}>{formatPrice(calculateTotal())}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.3rem', fontWeight: 'bold', marginTop: '1rem' }}>
                                <span>Tổng cộng:</span>
                                <span style={{ color: '#e74c3c' }}>{formatPrice(calculateTotal())}</span>
                            </div>
                        </div>

                        <div style={{ marginTop: '1.5rem' }}>
                            <Button
                                variant="success"
                                fullWidth
                                onClick={handleCheckout}
                                disabled={loading}
                            >
                                {loading ? 'Đang xử lý...' : 'Đặt hàng'}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
