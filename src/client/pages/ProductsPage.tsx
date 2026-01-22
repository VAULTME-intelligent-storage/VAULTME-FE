import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import Select from '../components/Select';
import Input from '../components/Input';
import Button from '../components/Button';
import { Product } from '../../shared/types';
import { CATEGORIES } from '../../shared/constants';

const ProductsPage: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('name');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    useEffect(() => {
        filterProducts();
    }, [products, selectedCategory, searchQuery, sortBy]);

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

        // Sort products
        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'price-low':
                    return a.price - b.price;
                case 'price-high':
                    return b.price - a.price;
                case 'newest':
                    return new Date(b.id).getTime() - new Date(a.id).getTime();
                default:
                    return 0;
            }
        });

        setFilteredProducts(filtered);
    };

    const clearFilters = () => {
        setSelectedCategory('');
        setSearchQuery('');
        setSortBy('name');
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem' }}>
                <p style={{ fontSize: '1.2rem', color: '#7f8c8d' }}>Loading products...</p>
            </div>
        );
    }

    return (
        <div style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
            {/* Header with Search */}
            <div style={{
                background: 'linear-gradient(135deg, #6a82fb, #fc5c7d)',
                height: '100vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                margin: 0
            }}>
                <div style={{
                    backgroundColor: 'white',
                    width: '80%',
                    maxWidth: '800px',
                    height: '80px',
                    borderRadius: '50px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 10px 0 30px',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                }}>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Tìm kiếm vật liệu xây dựng."
                        style={{
                            border: 'none',
                            outline: 'none',
                            fontSize: '1.2rem',
                            color: '#666',
                            flexGrow: 1
                        }}
                    />
                    <button
                        style={{
                            background: 'linear-gradient(to right, #6a82fb, #9b59b6)',
                            color: 'white',
                            border: 'none',
                            padding: '15px 40px',
                            borderRadius: '40px',
                            fontSize: '1.1rem',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            transition: 'transform 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'scale(1.05)';
                            e.currentTarget.style.opacity = '0.9';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                            e.currentTarget.style.opacity = '1';
                        }}
                    >
                        Tìm kiếm
                    </button>
                </div>
            </div>

            <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem', display: 'flex', gap: '2rem' }}>
                {/* Sidebar Filters */}
                <div style={{
                    width: '280px',
                    backgroundColor: 'white',
                    padding: '2rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                    height: 'fit-content',
                    position: 'sticky',
                    top: '2rem'
                }}>
                    <h3 style={{
                        fontSize: '1.3rem',
                        marginBottom: '1.5rem',
                        color: '#2c3e50',
                        fontWeight: '600'
                    }}>
                        Filters
                    </h3>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: '0.5rem',
                            fontWeight: '500',
                            color: '#2c3e50'
                        }}>
                            Category
                        </label>
                        <Select
                            value={selectedCategory}
                            onChange={setSelectedCategory}
                            options={[{ value: '', label: 'All Categories' }, ...CATEGORIES.map(cat => ({ value: cat, label: cat }))]}
                        />
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: '0.5rem',
                            fontWeight: '500',
                            color: '#2c3e50'
                        }}>
                            Sort By
                        </label>
                        <Select
                            value={sortBy}
                            onChange={setSortBy}
                            options={[
                                { value: 'name', label: 'Name (A-Z)' },
                                { value: 'price-low', label: 'Price (Low to High)' },
                                { value: 'price-high', label: 'Price (High to Low)' },
                                { value: 'newest', label: 'Newest First' }
                            ]}
                        />
                    </div>

                    <Button
                        onClick={clearFilters}
                        style={{
                            width: '100%',
                            backgroundColor: '#ecf0f1',
                            color: '#2c3e50',
                            border: '1px solid #bdc3c7'
                        }}
                    >
                        Clear Filters
                    </Button>
                </div>

                {/* Products Grid */}
                <div style={{ flex: 1 }}>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '2rem'
                    }}>
                        <h2 style={{
                            fontSize: '1.8rem',
                            color: '#2c3e50',
                            fontWeight: '300'
                        }}>
                            {filteredProducts.length} Products Found
                        </h2>
                    </div>

                    {filteredProducts.length === 0 ? (
                        <div style={{
                            textAlign: 'center',
                            padding: '4rem',
                            backgroundColor: 'white',
                            borderRadius: '8px',
                            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                        }}>
                            <p style={{ fontSize: '1.2rem', color: '#7f8c8d' }}>
                                No products found matching your criteria
                            </p>
                        </div>
                    ) : (
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                            gap: '2rem'
                        }}>
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductsPage;