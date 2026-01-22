import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SearchBar from '../components/SearchBar';
import ProductCard from '../components/ProductCard';
import { Product } from '../../shared/types';
import { PAGE_BACKGROUND_COLOR } from '../../shared/constants';

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const HomePage: React.FC = () => {
    const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
    const [isVisible, setIsVisible] = useState(false);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const heroRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Trigger animations on mount
        setIsVisible(true);

        // Fetch featured products
        const fetchFeaturedProducts = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/products');
                if (response.ok) {
                    const products = await response.json();
                    // Take first 6 products as featured
                    setFeaturedProducts(products.slice(0, 6));
                }
            } catch (error) {
                console.error('Error fetching products:', error);
            }
        };

        fetchFeaturedProducts();

        // Setup canvas animation
        const canvas = canvasRef.current;
        const hero = heroRef.current;
        
        if (!canvas || !hero) return;

        const context = canvas.getContext('2d');
        if (!context) return;

        // Configuration
        const frameCount = 168;
        const images: HTMLImageElement[] = [];
        const currentFrame = { index: 0 };

        // Set canvas size immediately
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Preload all images
        const preloadImages = () => {
            for (let i = 1; i <= frameCount; i++) {
                const img = new Image();
                const frameNumber = i.toString().padStart(3, '0');
                img.src = `/material image/ezgif-frame-${frameNumber}.jpg`;
                images[i - 1] = img;
                
                // Render first frame as soon as it loads
                if (i === 1) {
                    img.onload = () => render();
                }
            }
        };

        // Render frame on canvas
        const render = () => {
            const index = Math.min(
                Math.max(Math.round(currentFrame.index), 0),
                frameCount - 1
            );
            
            if (images[index] && images[index].complete) {
                // Clear canvas
                context.clearRect(0, 0, canvas.width, canvas.height);
                
                // Calculate scaling to cover canvas while maintaining aspect ratio
                const scale = Math.max(
                    canvas.width / images[index].width,
                    canvas.height / images[index].height
                );
                
                const x = (canvas.width / 2) - (images[index].width / 2) * scale;
                const y = (canvas.height / 2) - (images[index].height / 2) * scale;
                
                context.drawImage(
                    images[index],
                    x,
                    y,
                    images[index].width * scale,
                    images[index].height * scale
                );
            }
        };

        // Handle canvas resize
        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            render();
        };

        window.addEventListener('resize', handleResize);

        // Preload images
        preloadImages();

        // Setup GSAP ScrollTrigger WITHOUT pinning
        gsap.to(currentFrame, {
            index: frameCount - 1,
            ease: "none",
            scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "bottom top",
                scrub: 1,
                onUpdate: render
            }
        });

        // Cleanup
        return () => {
            window.removeEventListener('resize', handleResize);
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    const categories = [
        { name: 'Xi măng & Vữa', icon: '🏗️', link: '/products?category=Xi măng' },
        { name: 'Gạch & Ngói', icon: '🧱', link: '/products?category=Gạch' },
        { name: 'Thép & Kim loại', icon: '🔧', link: '/products?category=Thép' },
        { name: 'Ống & Phụ kiện', icon: '🔩', link: '/products?category=Ống' },
        { name: 'Cát & Đá', icon: '⛰️', link: '/products?category=Cát' },
        { name: 'Vật liệu cách nhiệt', icon: '🛡️', link: '/products?category=Cách nhiệt' }
    ];

    return (
        <div style={{ backgroundColor: PAGE_BACKGROUND_COLOR }}>
            {/* CSS Animations */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes float {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-20px) rotate(180deg); }
                }

                @keyframes bounce {
                    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
                    40% { transform: translateY(-10px); }
                    60% { transform: translateY(-5px); }
                }

                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                @keyframes slideInLeft {
                    from { opacity: 0; transform: translateX(-50px); }
                    to { opacity: 1; transform: translateX(0); }
                }

                @keyframes slideInRight {
                    from { opacity: 0; transform: translateX(50px); }
                    to { opacity: 1; transform: translateX(0); }
                }

                @keyframes slideInUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .animate-fade-in-up { animation: fadeInUp 0.8s ease-out forwards; }
                .animate-slide-in-left { animation: slideInLeft 0.8s ease-out forwards; }
                .animate-slide-in-right { animation: slideInRight 0.8s ease-out forwards; }
                .animate-pulse { animation: pulse 2s infinite; }
                .animate-delay-1 { animation-delay: 0.2s; }
                .animate-delay-2 { animation-delay: 0.4s; }
                .animate-delay-3 { animation-delay: 0.6s; }
                .animate-delay-4 { animation-delay: 0.8s; }
                .animate-delay-5 { animation-delay: 1.0s; }
                `
            }} />

            {/* Hero Section with Canvas Animation */}
            <div 
                ref={heroRef}
                style={{
                    position: 'relative',
                    color: 'white',
                    padding: '6rem 2rem',
                    textAlign: 'center',
                    minHeight: '100vh',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    overflow: 'hidden'
                }}
            >
                {/* Canvas Background */}
                <canvas
                    ref={canvasRef}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        zIndex: 0
                    }}
                />

                {/* Dark Overlay for better text readability */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.4)',
                    zIndex: 1
                }}></div>

                {/* Animated background elements */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'radial-gradient(circle at 20% 80%, rgba(255,255,255,0.05) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.05) 0%, transparent 50%)',
                    animation: 'float 6s ease-in-out infinite',
                    zIndex: 1
                }}></div>
                <div style={{
                    position: 'absolute',
                    top: '10%',
                    left: '10%',
                    width: '20px',
                    height: '20px',
                    backgroundColor: 'rgba(255,255,255,0.3)',
                    borderRadius: '50%',
                    animation: 'bounce 4s ease-in-out infinite',
                    zIndex: 1
                }}></div>
                <div style={{
                    position: 'absolute',
                    top: '60%',
                    right: '15%',
                    width: '15px',
                    height: '15px',
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    borderRadius: '50%',
                    animation: 'bounce 5s ease-in-out infinite reverse',
                    zIndex: 1
                }}></div>
                <div style={{
                    position: 'absolute',
                    bottom: '20%',
                    left: '20%',
                    width: '25px',
                    height: '25px',
                    backgroundColor: 'rgba(255,255,255,0.25)',
                    borderRadius: '50%',
                    animation: 'bounce 3s ease-in-out infinite',
                    zIndex: 1
                }}></div>

                <div style={{
                    maxWidth: '800px',
                    margin: '0 auto',
                    position: 'relative',
                    zIndex: 2,
                    transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
                    opacity: isVisible ? 1 : 0,
                    transition: 'all 1s ease-out'
                }}>
                    <h1 style={{
                        fontSize: '3.5rem',
                        marginBottom: '1rem',
                        fontWeight: '300',
                        lineHeight: '1.2',
                        textShadow: '2px 2px 8px rgba(0,0,0,0.5)'
                    }}>
                        Vật Liệu Xây Dựng.<br />
                        <span style={{ fontWeight: '600' }}>Đổi Mới.</span>
                    </h1>
                    <p style={{
                        fontSize: '1.4rem',
                        marginBottom: '3rem',
                        opacity: 0.95,
                        lineHeight: '1.6',
                        textShadow: '1px 1px 4px rgba(0,0,0,0.5)'
                    }}>
                        Công cụ nghiên cứu và hợp tác tối ưu dành cho nhà thầu và kỹ sư xây dựng.
                    </p>
                    <SearchBar />
                </div>
            </div>

            {/* Statistics Section */}
            <div style={{
                background: 'linear-gradient(135deg, #667eea 0%, #e0d914 100%)', // màu dưới backgroudn quay
                padding: '4rem 2rem',
                color: 'white'
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <h2 style={{
                        textAlign: 'center',
                        fontSize: '2.5rem',
                        marginBottom: '3rem',
                        fontWeight: '300',
                        opacity: 0,
                        animation: 'fadeInUp 0.8s ease-out 0.2s forwards'
                    }}>
                        Số liệu của chúng tôi
                    </h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '2rem'
                    }}>
                        <div style={{
                            textAlign: 'center',
                            padding: '2rem',
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '15px',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            opacity: 0,
                            animation: 'fadeInUp 0.8s ease-out 0.4s forwards'
                        }}>
                            <div style={{
                                fontSize: '3rem',
                                fontWeight: '700',
                                marginBottom: '1rem',
                                color: '#ffd700'
                            }}>500+</div>
                            <div style={{ fontSize: '1.2rem', opacity: 0.9 }}>Nhà Cung Cấp</div>
                        </div>
                        <div style={{
                            textAlign: 'center',
                            padding: '2rem',
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '15px',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            opacity: 0,
                            animation: 'fadeInUp 0.8s ease-out 0.6s forwards'
                        }}>
                            <div style={{
                                fontSize: '3rem',
                                fontWeight: '700',
                                marginBottom: '1rem',
                                color: '#ffd700'
                            }}>10,000+</div>
                            <div style={{ fontSize: '1.2rem', opacity: 0.9 }}>Sản Phẩm</div>
                        </div>
                        <div style={{
                            textAlign: 'center',
                            padding: '2rem',
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '15px',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            opacity: 0,
                            animation: 'fadeInUp 0.8s ease-out 0.8s forwards'
                        }}>
                            <div style={{
                                fontSize: '3rem',
                                fontWeight: '700',
                                marginBottom: '1rem',
                                color: '#ffd700'
                            }}>50,000+</div>
                            <div style={{ fontSize: '1.2rem', opacity: 0.9 }}>Khách Hàng</div>
                        </div>
                        <div style={{
                            textAlign: 'center',
                            padding: '2rem',
                            background: 'rgba(255, 255, 255, 0.1)',
                            borderRadius: '15px',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            opacity: 0,
                            animation: 'fadeInUp 0.8s ease-out 1s forwards'
                        }}>
                            <div style={{
                                fontSize: '3rem',
                                fontWeight: '700',
                                marginBottom: '1rem',
                                color: '#ffd700'
                            }}>98%</div>
                            <div style={{ fontSize: '1.2rem', opacity: 0.9 }}>Độ Hài Lòng</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Categories Section */}
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
                <h2 style={{
                    textAlign: 'center',
                    fontSize: '2.5rem',
                    marginBottom: '3rem',
                    color: '#2c3e50',
                    fontWeight: '300',
                    opacity: 0,
                    animation: 'fadeInUp 0.8s ease-out 0.3s forwards'
                }}>
                    Khám Phá Danh Mục
                </h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '2rem'
                }}>
                    {categories.map((category, index) => (
                        <Link
                            key={index}
                            to={category.link}
                            style={{
                                textDecoration: 'none',
                                backgroundColor: 'white',
                                padding: '2rem',
                                borderRadius: '8px',
                                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                                textAlign: 'center',
                                transition: 'transform 0.3s, box-shadow 0.3s',
                                display: 'block',
                                opacity: 0,
                                animation: `fadeInUp 0.8s ease-out ${0.5 + index * 0.1}s forwards`
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.15)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
                            }}
                        >
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{category.icon}</div>
                            <h3 style={{ color: '#2c3e50', marginBottom: '0.5rem' }}>{category.name}</h3>
                            <p style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>Discover products</p>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Featured Products Section */}
            <div style={{ backgroundColor: 'white', padding: '4rem 2rem' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <h2 style={{
                        textAlign: 'center',
                        fontSize: '2.5rem',
                        marginBottom: '3rem',
                        color: '#2c3e50',
                        fontWeight: '300'
                    }}>
                        Sản Phẩm Mới Nhất Trong Danh Mục
                    </h2>
                    {featuredProducts.length > 0 ? (
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                            gap: '2rem'
                        }}>
                            {featuredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', padding: '3rem' }}>
                            <p style={{ color: '#7f8c8d', fontSize: '1.1rem' }}>Đang tải sản phẩm nổi bật...</p>
                        </div>
                    )}
                    <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                        <Link
                            to="/products"
                            style={{
                                display: 'inline-block',
                                backgroundColor: '#3498db',
                                color: 'white',
                                padding: '1rem 2rem',
                                borderRadius: '4px',
                                textDecoration: 'none',
                                fontSize: '1.1rem',
                                fontWeight: '500',
                                transition: 'background-color 0.3s'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#2980b9';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#3498db';
                            }}
                        >
                            View All Products
                        </Link>
                    </div>
                </div>
            </div>

            {/* Design Inspiration Section */}
            <div style={{ backgroundColor: '#ffffff', padding: '4rem 2rem' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <h2 style={{
                        textAlign: 'center',
                        fontSize: '2.5rem',
                        marginBottom: '2rem',
                        color: '#404040',
                        fontWeight: '300',
                        opacity: 0,
                        animation: 'fadeInUp 0.8s ease-out 0.2s forwards'
                    }}>
                        Hãy Để Ý! Khám Phá Ý Tưởng Thiết Kế Xây Dựng
                    </h2>
                    <p style={{
                        textAlign: 'center',
                        fontSize: '1.2rem',
                        color: '#606060',
                        marginBottom: '3rem',
                        maxWidth: '600px',
                        margin: '0 auto 3rem',
                        opacity: 0,
                        animation: 'fadeInUp 0.8s ease-out 0.4s forwards'
                    }}>
                        Khám phá các kỹ thuật xây dựng sáng tạo, vật liệu bền vững và xu hướng kiến trúc.
                    </p>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '2rem'
                    }}>
                        <div style={{
                            backgroundColor: '#f0f0f0',
                            padding: '2rem',
                            borderRadius: '8px',
                            textAlign: 'center',
                            transition: 'transform 0.3s',
                            opacity: 0,
                            animation: 'slideInLeft 0.8s ease-out 0.6s forwards'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🏗️</div>
                            <h3 style={{ color: '#404040', marginBottom: '1rem' }}>Xây Dựng Hiện Đại</h3>
                            <p style={{ color: '#606060' }}>Các kỹ thuật mới nhất trong thiết kế và kỹ thuật xây dựng.</p>
                        </div>
                        <div style={{
                            backgroundColor: '#f0f0f0',
                            padding: '2rem',
                            borderRadius: '8px',
                            textAlign: 'center',
                            transition: 'transform 0.3s',
                            opacity: 0,
                            animation: 'fadeInUp 0.8s ease-out 0.8s forwards'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🌱</div>
                            <h3 style={{ color: '#404040', marginBottom: '1rem' }}>Xây Dựng Bền Vững</h3>
                            <p style={{ color: '#606060' }}>Vật liệu xanh và giải pháp thân thiện môi trường.</p>
                        </div>
                        <div style={{
                            backgroundColor: '#f0f0f0',
                            padding: '2rem',
                            borderRadius: '8px',
                            textAlign: 'center',
                            transition: 'transform 0.3s',
                            opacity: 0,
                            animation: 'slideInRight 0.8s ease-out 1.0s forwards'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🤖</div>
                            <h3 style={{ color: '#404040', marginBottom: '1rem' }}>Xây Dựng Thông Minh</h3>
                            <p style={{ color: '#606060' }}>Công nghệ tiên tiến và tự động hóa trong xây dựng.</p>
                        </div>
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                        <Link
                            to="/articles"
                            style={{
                                display: 'inline-block',
                                backgroundColor: '#404040',
                                color: 'white',
                                padding: '1rem 2rem',
                                borderRadius: '4px',
                                textDecoration: 'none',
                                fontSize: '1.1rem',
                                fontWeight: '500',
                                transition: 'background-color 0.3s'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#505050';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#404040';
                            }}
                        >
                            Khám Phá Ý Tưởng
                        </Link>
                    </div>
                </div>
            </div>

            {/* Suppliers Section */}
            <div style={{ backgroundColor: '#f0f0f0', padding: '4rem 2rem' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <h2 style={{
                        textAlign: 'center',
                        fontSize: '2.5rem',
                        marginBottom: '2rem',
                        color: '#404040',
                        fontWeight: '300'
                    }}>
                        Nhà Cung Cấp Hàng Đầu Ngành
                    </h2>
                    <p style={{
                        textAlign: 'center',
                        fontSize: '1.2rem',
                        color: '#606060',
                        marginBottom: '3rem'
                    }}>
                        Chúng tôi chỉ giới thiệu các nhà sản xuất ưu tú, giúp dự án của bạn tỏa sáng.
                    </p>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '2rem'
                    }}>
                        <div style={{
                            backgroundColor: 'white',
                            padding: '2rem',
                            borderRadius: '8px',
                            textAlign: 'center',
                            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                            transition: 'transform 0.3s'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏭</div>
                            <h3 style={{ color: '#404040', marginBottom: '0.5rem' }}>Công Ty Xi Măng Cao Cấp</h3>
                            <p style={{ color: '#606060', fontSize: '0.9rem' }}>Xi măng chất lượng cao cho mọi nhu cầu xây dựng.</p>
                        </div>
                        <div style={{
                            backgroundColor: 'white',
                            padding: '2rem',
                            borderRadius: '8px',
                            textAlign: 'center',
                            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                            transition: 'transform 0.3s'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔧</div>
                            <h3 style={{ color: '#404040', marginBottom: '0.5rem' }}>Công Ty Thép</h3>
                            <p style={{ color: '#606060', fontSize: '0.9rem' }}>Sản phẩm thép và kim loại bền vững.</p>
                        </div>
                        <div style={{
                            backgroundColor: 'white',
                            padding: '2rem',
                            borderRadius: '8px',
                            textAlign: 'center',
                            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                            transition: 'transform 0.3s'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🧱</div>
                            <h3 style={{ color: '#404040', marginBottom: '0.5rem' }}>Chủ Gạch</h3>
                            <p style={{ color: '#606060', fontSize: '0.9rem' }}>Gạch cao cấp và vật liệu xây dựng.</p>
                        </div>
                        <div style={{
                            backgroundColor: 'white',
                            padding: '2rem',
                            borderRadius: '8px',
                            textAlign: 'center',
                            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                            transition: 'transform 0.3s'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🌿</div>
                            <h3 style={{ color: '#404040', marginBottom: '0.5rem' }}>Vật Liệu Xanh</h3>
                            <p style={{ color: '#606060', fontSize: '0.9rem' }}>Vật liệu xây dựng bền vững và thân thiện môi trường.</p>
                        </div>
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                        <Link
                            to="/suppliers"
                            style={{
                                display: 'inline-block',
                                backgroundColor: '#404040',
                                color: 'white',
                                padding: '1rem 2rem',
                                borderRadius: '4px',
                                textDecoration: 'none',
                                fontSize: '1.1rem',
                                fontWeight: '500',
                                transition: 'background-color 0.3s'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#505050';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#404040';
                            }}
                        >
                            Khám Phá Nhà Cung Cấp
                        </Link>
                    </div>
                </div>
            </div>

            {/* Testimonials Section */}
            <div style={{
                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                padding: '4rem 2rem',
                color: 'white'
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <h2 style={{
                        textAlign: 'center',
                        fontSize: '2.5rem',
                        marginBottom: '3rem',
                        fontWeight: '300',
                        opacity: 0,
                        animation: 'fadeInUp 0.8s ease-out 0.2s forwards'
                    }}>
                        Khách Hàng Nói Gì Về Chúng Tôi
                    </h2>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '2rem'
                    }}>
                        <div style={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            padding: '2rem',
                            borderRadius: '15px',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            opacity: 0,
                            animation: 'fadeInUp 0.8s ease-out 0.4s forwards'
                        }}>
                            <div style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>⭐⭐⭐⭐⭐</div>
                            <p style={{
                                fontSize: '1.1rem',
                                lineHeight: '1.6',
                                marginBottom: '1.5rem',
                                fontStyle: 'italic'
                            }}>
                                "MaterialHub đã cách mạng hóa cách chúng tôi tìm nguồn vật liệu xây dựng. Chất lượng sản phẩm và dịch vụ vượt trội!"
                            </p>
                            <div style={{ fontWeight: '600', fontSize: '1rem' }}>Nguyễn Văn A</div>
                            <div style={{ opacity: 0.8, fontSize: '0.9rem' }}>Giám đốc Dự án, Công ty Xây dựng ABC</div>
                        </div>
                        <div style={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            padding: '2rem',
                            borderRadius: '15px',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            opacity: 0,
                            animation: 'fadeInUp 0.8s ease-out 0.6s forwards'
                        }}>
                            <div style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>⭐⭐⭐⭐⭐</div>
                            <p style={{
                                fontSize: '1.1rem',
                                lineHeight: '1.6',
                                marginBottom: '1.5rem',
                                fontStyle: 'italic'
                            }}>
                                "Tiết kiệm được 20% chi phí và thời gian nhờ nền tảng này. Giao diện thân thiện và hỗ trợ khách hàng tuyệt vời."
                            </p>
                            <div style={{ fontWeight: '600', fontSize: '1rem' }}>Trần Thị B</div>
                            <div style={{ opacity: 0.8, fontSize: '0.9rem' }}>Kỹ sư Xây dựng, Công ty TNHH DEF</div>
                        </div>
                        <div style={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            padding: '2rem',
                            borderRadius: '15px',
                            backdropFilter: 'blur(10px)',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            opacity: 0,
                            animation: 'fadeInUp 0.8s ease-out 0.8s forwards'
                        }}>
                            <div style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>⭐⭐⭐⭐⭐</div>
                            <p style={{
                                fontSize: '1.1rem',
                                lineHeight: '1.6',
                                marginBottom: '1.5rem',
                                fontStyle: 'italic'
                            }}>
                                "Đã sử dụng MaterialHub cho 5 dự án lớn. Luôn tìm được đúng vật liệu với giá cả cạnh tranh nhất."
                            </p>
                            <div style={{ fontWeight: '600', fontSize: '1rem' }}>Lê Văn C</div>
                            <div style={{ opacity: 0.8, fontSize: '0.9rem' }}>Chủ thầu, Công ty GHI Corp</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Magazine Section */}
            <div style={{ backgroundColor: 'white', padding: '4rem 2rem' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <h2 style={{
                        textAlign: 'center',
                        fontSize: '2.5rem',
                        marginBottom: '2rem',
                        color: '#404040',
                        fontWeight: '300'
                    }}>
                        Xu Hướng & Thông Tin Xây Dựng
                    </h2>
                    <p style={{
                        textAlign: 'center',
                        fontSize: '1.2rem',
                        color: '#606060',
                        marginBottom: '3rem'
                    }}>
                        Cập nhật những tiến bộ mới nhất trong công nghệ xây dựng, vật liệu và thiết kế.
                    </p>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                        gap: '2rem'
                    }}>
                        <div style={{
                            backgroundColor: '#f0f0f0',
                            padding: '2rem',
                            borderRadius: '8px',
                            transition: 'transform 0.3s'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <h3 style={{ color: '#404040', marginBottom: '1rem' }}>Vật Liệu Xây Dựng Bền Vững 2026</h3>
                            <p style={{ color: '#606060', marginBottom: '1rem' }}>
                                Khám phá các vật liệu thân thiện môi trường đang cách mạng hóa ngành xây dựng...
                            </p>
                            <span style={{ color: '#404040', fontSize: '0.9rem', fontWeight: '500' }}>20 tháng 1, 2026</span>
                        </div>
                        <div style={{
                            backgroundColor: '#f0f0f0',
                            padding: '2rem',
                            borderRadius: '8px',
                            transition: 'transform 0.3s'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <h3 style={{ color: '#404040', marginBottom: '1rem' }}>Xây Dựng Thông Minh: IoT Trong Xây Dựng</h3>
                            <p style={{ color: '#606060', marginBottom: '1rem' }}>
                                Công nghệ Internet of Things đang biến đổi các công trường xây dựng như thế nào...
                            </p>
                            <span style={{ color: '#404040', fontSize: '0.9rem', fontWeight: '500' }}>15 tháng 1, 2026</span>
                        </div>
                        <div style={{
                            backgroundColor: '#f0f0f0',
                            padding: '2rem',
                            borderRadius: '8px',
                            transition: 'transform 0.3s'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <h3 style={{ color: '#404040', marginBottom: '1rem' }}>Thách Thức Cơ Sở Hạ Tầng Đô Thị</h3>
                            <p style={{ color: '#606060', marginBottom: '1rem' }}>
                                Giải quyết nhu cầu ngày càng tăng của sự phát triển thành phố hiện đại...
                            </p>
                            <span style={{ color: '#404040', fontSize: '0.9rem', fontWeight: '500' }}>10 tháng 1, 2026</span>
                        </div>
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                        <Link
                            to="/articles"
                            style={{
                                display: 'inline-block',
                                backgroundColor: '#404040',
                                color: 'white',
                                padding: '1rem 2rem',
                                borderRadius: '4px',
                                textDecoration: 'none',
                                fontSize: '1.1rem',
                                fontWeight: '500',
                                transition: 'background-color 0.3s'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#505050';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = '#404040';
                            }}
                        >
                            Đọc Thêm Bài Viết
                        </Link>
                    </div>
                </div>
            </div>

            {/* Build Your Vision Section */}
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem', textAlign: 'center' }}>
                <h2 style={{
                    fontSize: '2.5rem',
                    marginBottom: '2rem',
                    color: '#404040',
                    fontWeight: '300'
                }}>
                    Xây Dựng Tầm Nhìn Của Bạn
                </h2>
                <p style={{
                    fontSize: '1.2rem',
                    color: '#606060',
                    marginBottom: '3rem',
                    maxWidth: '600px',
                    margin: '0 auto 3rem'
                }}>
                    Khám phá những vật liệu hoàn hảo để hiện thực hóa dự án xây dựng của bạn.
                    Từ các lựa chọn bền vững đến giải pháp sáng tạo, tìm cảm hứng cho mọi công trình.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
                    <Link
                        to="/register"
                        style={{
                            backgroundColor: '#404040',
                            color: 'white',
                            padding: '1rem 2rem',
                            borderRadius: '4px',
                            textDecoration: 'none',
                            fontSize: '1.1rem',
                            fontWeight: '500',
                            transition: 'background-color 0.3s'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#505050';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#404040';
                        }}
                    >
                        Đăng Ký Bán Hàng
                    </Link>
                    <Link
                        to="/products"
                        style={{
                            backgroundColor: 'transparent',
                            color: '#404040',
                            padding: '1rem 2rem',
                            border: '2px solid #404040',
                            borderRadius: '4px',
                            textDecoration: 'none',
                            fontSize: '1.1rem',
                            fontWeight: '500',
                            transition: 'all 0.3s'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#404040';
                            e.currentTarget.style.color = 'white';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                            e.currentTarget.style.color = '#404040';
                        }}
                    >
                        Bắt Đầu Khám Phá
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
