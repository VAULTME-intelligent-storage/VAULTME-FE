import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../shared/types';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(price);
    };

    return (
        <Link
            to={`/products/${product.id}`}
            style={{
                textDecoration: 'none',
                color: 'inherit',
                display: 'block'
            }}
        >
            <div style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                overflow: 'hidden',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                cursor: 'pointer',
                height: '100%'
            }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
                }}>
                <div style={{
                    height: '280px',
                    backgroundColor: '#f8f9fa',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    position: 'relative'
                }}>
                    {product.images && product.images.length > 0 ? (
                        <img
                            src={product.images[0]}
                            alt={product.name}
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                transition: 'transform 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'scale(1.05)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'scale(1)';
                            }}
                        />
                    ) : (
                        <div style={{ fontSize: '4rem', color: '#dee2e6' }}>🏗️</div>
                    )}
                    {product.stock === 0 && (
                        <div style={{
                            position: 'absolute',
                            top: '10px',
                            right: '10px',
                            backgroundColor: '#e74c3c',
                            color: 'white',
                            padding: '0.25rem 0.5rem',
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 'bold'
                        }}>
                            Out of Stock
                        </div>
                    )}
                </div>

                <div style={{ padding: '1.5rem' }}>
                    <div style={{ marginBottom: '0.5rem' }}>
                        <span style={{
                            backgroundColor: '#3498db',
                            color: 'white',
                            padding: '0.25rem 0.5rem',
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: '500'
                        }}>
                            {product.category}
                        </span>
                    </div>

                    <h3 style={{
                        fontSize: '1.2rem',
                        marginBottom: '0.5rem',
                        color: '#2c3e50',
                        fontWeight: '600',
                        lineHeight: '1.3',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical'
                    }}>
                        {product.name}
                    </h3>

                    <p style={{
                        color: '#7f8c8d',
                        fontSize: '0.9rem',
                        marginBottom: '1rem',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        lineHeight: '1.4'
                    }}>
                        {product.description}
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <div style={{
                                fontSize: '1.3rem',
                                fontWeight: 'bold',
                                color: '#e74c3c',
                                marginBottom: '0.25rem'
                            }}>
                                {formatPrice(product.price)}
                            </div>
                            <div style={{
                                fontSize: '0.85rem',
                                color: '#7f8c8d'
                            }}>
                                mỗi {product.unit}
                            </div>
                        </div>

                        <div style={{
                            backgroundColor: product.stock > 0 ? '#27ae60' : '#95a5a6',
                            color: 'white',
                            padding: '0.5rem 1rem',
                            borderRadius: '20px',
                            fontSize: '0.85rem',
                            fontWeight: '500'
                        }}>
                            {product.stock > 0 ? 'Còn hàng' : 'Hết hàng'}
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
