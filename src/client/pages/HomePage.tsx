import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
    return (
        <div>
            <div style={{
                backgroundColor: '#3498db',
                color: 'white',
                padding: '4rem 2rem',
                textAlign: 'center'
            }}>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
                        Sàn Vật Liệu Xây Dựng Trực Tuyến
                    </h1>
                    <p style={{ fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.9 }}>
                        Kết nối người mua và người bán vật liệu xây dựng một cách nhanh chóng và tin cậy
                    </p>
                    <Link
                        to="/products"
                        style={{
                            display: 'inline-block',
                            backgroundColor: 'white',
                            color: '#3498db',
                            padding: '1rem 2rem',
                            borderRadius: '4px',
                            textDecoration: 'none',
                            fontSize: '1.1rem',
                            fontWeight: 'bold',
                            transition: 'transform 0.2s'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'scale(1.05)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                        }}
                    >
                        Khám phá sản phẩm
                    </Link>
                </div>
            </div>

            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
                <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '3rem', color: '#2c3e50' }}>
                    Tại sao chọn chúng tôi?
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    <div style={{ textAlign: 'center', padding: '2rem' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏗️</div>
                        <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: '#2c3e50' }}>Đa dạng sản phẩm</h3>
                        <p style={{ color: '#7f8c8d' }}>
                            Hàng ngàn loại vật liệu xây dựng từ xi măng, cát, gạch đến thép, ống nước
                        </p>
                    </div>

                    <div style={{ textAlign: 'center', padding: '2rem' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💰</div>
                        <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: '#2c3e50' }}>Giá cả cạnh tranh</h3>
                        <p style={{ color: '#7f8c8d' }}>
                            Kết nối trực tiếp với người bán, không qua trung gian, giá tốt nhất
                        </p>
                    </div>

                    <div style={{ textAlign: 'center', padding: '2rem' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚚</div>
                        <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: '#2c3e50' }}>Giao hàng nhanh</h3>
                        <p style={{ color: '#7f8c8d' }}>
                            Giao hàng tận nơi, theo dõi đơn hàng dễ dàng
                        </p>
                    </div>

                    <div style={{ textAlign: 'center', padding: '2rem' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤝</div>
                        <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: '#2c3e50' }}>Tin cậy</h3>
                        <p style={{ color: '#7f8c8d' }}>
                            Hệ thống đánh giá và tin nhắn trực tiếp với người bán
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
