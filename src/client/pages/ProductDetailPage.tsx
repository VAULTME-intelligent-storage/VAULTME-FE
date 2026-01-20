import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { CartContext } from '../contexts/CartContext';
import Button from '../components/Button';
import Input from '../components/Input';
import { Product } from '../../shared/types';

const ProductDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const { addToCart } = useContext(CartContext);
    const [product, setProduct] = useState<Product | null>(null);
    const [quantity, setQuantity] = useState('1');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            fetchProduct();
        }
    }, [id]);

    const fetchProduct = async () => {
        try {
            const response = await fetch(`http://localhost:5000/api/products/${id}`);
            if (response.ok) {
                const data = await response.json();
                setProduct(data);
            } else {
                navigate('/products');
            }
        } catch (error) {
            console.error('Failed to fetch product:', error);
            navigate('/products');
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = () => {
        if (!user) {
            navigate('/login');
            return;
        }

        if (user.role !== 'user') {
            alert('Chỉ người mua mới có thể thêm sản phẩm vào giỏ hàng');
            return;
        }

        const qty = parseInt(quantity);
        if (qty > 0 && qty <= product!.stock) {
            addToCart(product!.id, qty);
            alert('Đã thêm vào giỏ hàng');
        }
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price);
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem' }}>
                <p>Đang tải...</p>
            </div>
        );
    }

    if (!product) {
        return null;
    }

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
            <div style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                padding: '2rem',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
                    <div>
                        <div style={{
                            height: '400px',
                            backgroundColor: '#ecf0f1',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            overflow: 'hidden'
                        }}>
                            {product.images && product.images.length > 0 ? (
                                <img
                                    src={product.images[0]}
                                    alt={product.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            ) : (
                                <div style={{ fontSize: '5rem', color: '#95a5a6' }}>📦</div>
                            )}
                        </div>
                    </div>

                    <div>
                        <h1 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#2c3e50' }}>
                            {product.name}
                        </h1>

                        <div style={{
                            display: 'inline-block',
                            backgroundColor: '#3498db',
                            color: 'white',
                            padding: '0.5rem 1rem',
                            borderRadius: '4px',
                            marginBottom: '1rem'
                        }}>
                            {product.category}
                        </div>

                        <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#e74c3c', marginBottom: '1rem' }}>
                            {formatPrice(product.price)}/{product.unit}
                        </div>

                        <div style={{
                            padding: '1rem',
                            backgroundColor: product.stock > 0 ? '#d5f4e6' : '#fadbd8',
                            borderRadius: '4px',
                            marginBottom: '2rem'
                        }}>
                            <span style={{
                                color: product.stock > 0 ? '#27ae60' : '#e74c3c',
                                fontWeight: 'bold'
                            }}>
                                {product.stock > 0 ? `Còn hàng: ${product.stock} ${product.unit}` : 'Hết hàng'}
                            </span>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#2c3e50' }}>Mô tả</h3>
                            <p style={{ color: '#7f8c8d', lineHeight: '1.6' }}>{product.description}</p>
                        </div>

                        {Object.keys(product.specifications).length > 0 && (
                            <div style={{ marginBottom: '2rem' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#2c3e50' }}>Thông số kỹ thuật</h3>
                                <div style={{ backgroundColor: '#f8f9fa', padding: '1rem', borderRadius: '4px' }}>
                                    {Object.entries(product.specifications).map(([key, value]) => (
                                        <div key={key} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #e9ecef' }}>
                                            <span style={{ color: '#7f8c8d' }}>{key}:</span>
                                            <span style={{ fontWeight: '500', color: '#2c3e50' }}>{value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {user?.role === 'user' && product.stock > 0 && (
                            <div>
                                <div style={{ marginBottom: '1rem', maxWidth: '200px' }}>
                                    <Input
                                        type="number"
                                        value={quantity}
                                        onChange={setQuantity}
                                        label="Số lượng"
                                    />
                                </div>
                                <Button onClick={handleAddToCart} variant="success">
                                    Thêm vào giỏ hàng
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;
