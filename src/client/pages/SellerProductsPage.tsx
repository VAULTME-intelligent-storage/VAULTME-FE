import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import Button from '../components/Button';
import Input from '../components/Input';
import Select from '../components/Select';
import { Product } from '../../shared/types';
import { CATEGORIES, UNITS } from '../../shared/constants';

const SellerProductsPage: React.FC = () => {
    const { token } = useContext(AuthContext);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        description: '',
        price: '',
        unit: '',
        stock: ''
    });

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/products/seller/my-products', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const url = editingId
            ? `http://localhost:5000/api/products/${editingId}`
            : 'http://localhost:5000/api/products';

        const method = editingId ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    ...formData,
                    price: parseFloat(formData.price),
                    stock: parseInt(formData.stock)
                })
            });

            if (response.ok) {
                alert(editingId ? 'Cập nhật thành công' : 'Tạo sản phẩm thành công');
                resetForm();
                fetchProducts();
            } else {
                const data = await response.json();
                alert(data.error || 'Có lỗi xảy ra');
            }
        } catch (error) {
            alert('Có lỗi xảy ra. Vui lòng thử lại sau.');
        }
    };

    const handleEdit = (product: Product) => {
        setEditingId(product.id);
        setFormData({
            name: product.name,
            category: product.category,
            description: product.description,
            price: product.price.toString(),
            unit: product.unit,
            stock: product.stock.toString()
        });
        setShowForm(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
            return;
        }

        try {
            const response = await fetch(`http://localhost:5000/api/products/${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.ok) {
                alert('Xóa thành công');
                fetchProducts();
            } else {
                alert('Xóa thất bại');
            }
        } catch (error) {
            alert('Có lỗi xảy ra. Vui lòng thử lại sau.');
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            category: '',
            description: '',
            price: '',
            unit: '',
            stock: ''
        });
        setEditingId(null);
        setShowForm(false);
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

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2rem', color: '#2c3e50' }}>
                    Sản phẩm của tôi
                </h1>
                <Button onClick={() => setShowForm(!showForm)}>
                    {showForm ? 'Hủy' : '+ Thêm sản phẩm'}
                </Button>
            </div>

            {showForm && (
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    padding: '2rem',
                    marginBottom: '2rem',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#2c3e50' }}>
                        {editingId ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}
                    </h2>

                    <form onSubmit={handleSubmit}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <Input
                                value={formData.name}
                                onChange={(value) => setFormData({ ...formData, name: value })}
                                label="Tên sản phẩm"
                                required
                            />

                            <Select
                                value={formData.category}
                                onChange={(value) => setFormData({ ...formData, category: value })}
                                options={CATEGORIES.map(cat => ({ value: cat, label: cat }))}
                                label="Danh mục"
                                placeholder="Chọn danh mục"
                                required
                            />

                            <Input
                                type="number"
                                value={formData.price}
                                onChange={(value) => setFormData({ ...formData, price: value })}
                                label="Giá"
                                required
                            />

                            <Select
                                value={formData.unit}
                                onChange={(value) => setFormData({ ...formData, unit: value })}
                                options={UNITS.map(unit => ({ value: unit, label: unit }))}
                                label="Đơn vị"
                                placeholder="Chọn đơn vị"
                                required
                            />

                            <Input
                                type="number"
                                value={formData.stock}
                                onChange={(value) => setFormData({ ...formData, stock: value })}
                                label="Số lượng"
                                required
                            />
                        </div>

                        <div style={{ marginTop: '1rem' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '0.5rem',
                                fontWeight: '500',
                                color: '#2c3e50'
                            }}>
                                Mô tả <span style={{ color: '#e74c3c' }}>*</span>
                            </label>
                            <textarea
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.75rem',
                                    border: '1px solid #bdc3c7',
                                    borderRadius: '4px',
                                    fontSize: '1rem',
                                    minHeight: '100px',
                                    resize: 'vertical'
                                }}
                            />
                        </div>

                        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
                            <Button type="submit" variant="success">
                                {editingId ? 'Cập nhật' : 'Tạo sản phẩm'}
                            </Button>
                            {editingId && (
                                <Button variant="secondary" onClick={resetForm}>
                                    Hủy chỉnh sửa
                                </Button>
                            )}
                        </div>
                    </form>
                </div>
            )}

            {products.length === 0 ? (
                <div style={{
                    backgroundColor: 'white',
                    padding: '4rem 2rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    textAlign: 'center'
                }}>
                    <p style={{ fontSize: '1.2rem', color: '#7f8c8d' }}>
                        Bạn chưa có sản phẩm nào. Hãy thêm sản phẩm đầu tiên!
                    </p>
                </div>
            ) : (
                <div style={{ overflowX: 'auto' }}>
                    <table style={{
                        width: '100%',
                        backgroundColor: 'white',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #ecf0f1' }}>
                                <th style={{ padding: '1rem', textAlign: 'left', color: '#7f8c8d', fontWeight: '500' }}>Tên sản phẩm</th>
                                <th style={{ padding: '1rem', textAlign: 'left', color: '#7f8c8d', fontWeight: '500' }}>Danh mục</th>
                                <th style={{ padding: '1rem', textAlign: 'right', color: '#7f8c8d', fontWeight: '500' }}>Giá</th>
                                <th style={{ padding: '1rem', textAlign: 'center', color: '#7f8c8d', fontWeight: '500' }}>Tồn kho</th>
                                <th style={{ padding: '1rem', textAlign: 'center', color: '#7f8c8d', fontWeight: '500' }}>Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(product => (
                                <tr key={product.id} style={{ borderBottom: '1px solid #ecf0f1' }}>
                                    <td style={{ padding: '1rem' }}>{product.name}</td>
                                    <td style={{ padding: '1rem', color: '#7f8c8d' }}>{product.category}</td>
                                    <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 'bold' }}>
                                        {formatPrice(product.price)}/{product.unit}
                                    </td>
                                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                                        <span style={{
                                            backgroundColor: product.stock > 0 ? '#d5f4e6' : '#fadbd8',
                                            color: product.stock > 0 ? '#27ae60' : '#e74c3c',
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '4px',
                                            fontSize: '0.9rem'
                                        }}>
                                            {product.stock}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                                            <button
                                                onClick={() => handleEdit(product)}
                                                style={{
                                                    backgroundColor: '#3498db',
                                                    color: 'white',
                                                    border: 'none',
                                                    padding: '0.5rem 1rem',
                                                    borderRadius: '4px',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                Sửa
                                            </button>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                style={{
                                                    backgroundColor: '#e74c3c',
                                                    color: 'white',
                                                    border: 'none',
                                                    padding: '0.5rem 1rem',
                                                    borderRadius: '4px',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                Xóa
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default SellerProductsPage;
