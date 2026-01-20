import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import Select from '../components/Select';
import Input from '../components/Input';
import { Product } from '../../shared/types';
import { CATEGORIES } from '../../shared/constants';

const ProductsPage: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    useEffect(() => {
        filterProducts();
    }, [products, selectedCategory, searchQuery]);

    const fetchProducts = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/products');
            if (response.ok) {
                const data = await response.json();
                setProducts(data);
            }
        } catch (error) {
            console.error('Failed to fetch products:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterProducts = () => {
        let filtered = products;

        if (selectedCategory) {
            filtered = filtered.filter(p => p.category === selectedCategory);
        }

        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query)
            );
        }

        setFilteredProducts(filtered);
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem' }}>
                <p>Đang tải sản phẩm...</p>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#2c3e50' }}>
                Danh sách sản phẩm
            </h1>

            <div style={{
                backgroundColor: 'white',
                padding: '1.5rem',
                borderRadius: '8px',
                marginBottom: '2rem',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <Input
                        type="text"
                        value={searchQuery}
                        onChange={setSearchQuery}
                        placeholder="Tìm kiếm sản phẩm..."
                    />

                    <Select
                        value={selectedCategory}
                        onChange={setSelectedCategory}
                        options={CATEGORIES.map(cat => ({ value: cat, label: cat }))}
                        placeholder="Tất cả danh mục"
                    />
                </div>
            </div>

            {filteredProducts.length === 0 ? (
                <div style={{
                    textAlign: 'center',
                    padding: '4rem',
                    backgroundColor: 'white',
                    borderRadius: '8px'
                }}>
                    <p style={{ fontSize: '1.2rem', color: '#7f8c8d' }}>
                        Không tìm thấy sản phẩm nào
                    </p>
                </div>
            ) : (
                <>
                    <p style={{ marginBottom: '1rem', color: '#7f8c8d' }}>
                        Hiển thị {filteredProducts.length} sản phẩm
                    </p>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: '1.5rem'
                    }}>
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default ProductsPage;
