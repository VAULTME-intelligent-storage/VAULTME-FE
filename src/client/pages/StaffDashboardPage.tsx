import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { Product, Order } from '../../shared/types';
import Button from '../components/Button';
import Input from '../components/Input';

const StaffDashboardPage: React.FC = () => {
    const { token } = useContext(AuthContext);
    const navigate = useNavigate();
    const [products, setProducts] = useState<Product[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'add-product'>('products');
    const [loading, setLoading] = useState(false);

    const [newProduct, setNewProduct] = useState({
        name: '',
        category: 'Xi măng',
        description: '',
        price: '',
        unit: 'Bao',
        stock: ''
    });

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    const fetchData = async () => {
        if (activeTab === 'add-product') return;

        setLoading(true);
        try {
            if (activeTab === 'products') {
                const response = await fetch('http://localhost:5000/api/products');
                if (response.ok) {
                    const data = await response.json();
                    setProducts(data);
                }
            } else if (activeTab === 'orders') {
                const response = await fetch('http://localhost:5000/api/orders', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    setOrders(data);
                }
            }
        } catch (error) {
            console.error('Failed to fetch data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddProduct = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const response = await fetch('http://localhost:5000/api/products', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    ...newProduct,
                    price: parseFloat(newProduct.price),
                    stock: parseFloat(newProduct.stock)
                })
            });

            if (response.ok) {
                alert('Thêm sản phẩm thành công!');
                setNewProduct({
                    name: '',
                    category: 'Xi măng',
                    description: '',
                    price: '',
                    unit: 'Bao',
                    stock: ''
                });
                setActiveTab('products');
            }
        } catch (error) {
            console.error('Failed to add product:', error);
        }
    };

    const updateOrderStatus = async (orderId: string, status: string) => {
        try {
            const response = await fetch(`http://localhost:5000/api/orders/${orderId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ status })
            });

            if (response.ok) {
                setOrders(orders.map(o => o.id === orderId ? { ...o, status: status as any } : o));
            }
        } catch (error) {
            console.error('Failed to update order:', error);
        }
    };

    const deleteProduct = async (productId: string) => {
        if (!confirm('Bạn có chắc muốn xóa sản phẩm này?')) return;

        try {
            const response = await fetch(`http://localhost:5000/api/products/${productId}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` }
            });

            if (response.ok) {
                setProducts(products.filter(p => p.id !== productId));
            }
        } catch (error) {
            console.error('Failed to delete product:', error);
        }
    };

    const tabStyle = (tab: string) => ({
        padding: '1rem 2rem',
        backgroundColor: activeTab === tab ? '#3498db' : '#ecf0f1',
        color: activeTab === tab ? 'white' : '#2c3e50',
        border: 'none',
        cursor: 'pointer',
        fontSize: '1rem',
        fontWeight: '500',
        transition: 'all 0.3s'
    });

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#ecf0f1' }}>
            <div style={{
                width: '250px',
                backgroundColor: '#34495e',
                color: 'white',
                padding: '2rem 1rem',
                position: 'sticky',
                top: 0,
                height: '100vh',
                overflowY: 'auto'
            }}>
                <div style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>👔 Staff</h2>
                    <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>Quản lý sản phẩm & đơn hàng</p>
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <button
                        onClick={() => setActiveTab('products')}
                        style={{
                            padding: '1rem',
                            backgroundColor: activeTab === 'products' ? '#3498db' : 'transparent',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontSize: '1rem',
                            transition: 'all 0.3s'
                        }}
                    >
                        📦 Sản phẩm
                    </button>
                    <button
                        onClick={() => setActiveTab('orders')}
                        style={{
                            padding: '1rem',
                            backgroundColor: activeTab === 'orders' ? '#3498db' : 'transparent',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontSize: '1rem',
                            transition: 'all 0.3s'
                        }}
                    >
                        🛒 Đơn hàng
                    </button>
                    <button
                        onClick={() => setActiveTab('add-product')}
                        style={{
                            padding: '1rem',
                            backgroundColor: activeTab === 'add-product' ? '#3498db' : 'transparent',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            textAlign: 'left',
                            fontSize: '1rem',
                            transition: 'all 0.3s'
                        }}
                    >
                        ➕ Thêm sản phẩm
                    </button>
                </nav>
            </div>

            <div style={{ marginLeft: '250px', flex: 1, padding: '2rem' }}>

                {activeTab === 'add-product' && (
                    <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                        <h2 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#2c3e50' }}>Thêm sản phẩm mới</h2>
                        <form onSubmit={handleAddProduct}>
                            <Input
                                label="Tên sản phẩm"
                                value={newProduct.name}
                                onChange={(value) => setNewProduct({ ...newProduct, name: value })}
                                required
                            />

                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#2c3e50' }}>
                                    Danh mục <span style={{ color: '#e74c3c' }}>*</span>
                                </label>
                                <select
                                    value={newProduct.category}
                                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                                    required
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        border: '1px solid #bdc3c7',
                                        borderRadius: '4px',
                                        fontSize: '1rem'
                                    }}
                                >
                                    <option>Xi măng</option>
                                    <option>Gạch</option>
                                    <option>Sắt thép</option>
                                    <option>Cát đá</option>
                                    <option>Sơn</option>
                                    <option>Gỗ</option>
                                </select>
                            </div>

                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#2c3e50' }}>
                                    Mô tả <span style={{ color: '#e74c3c' }}>*</span>
                                </label>
                                <textarea
                                    value={newProduct.description}
                                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                                    required
                                    rows={4}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        border: '1px solid #bdc3c7',
                                        borderRadius: '4px',
                                        fontSize: '1rem',
                                        fontFamily: 'inherit',
                                        resize: 'vertical'
                                    }}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <Input
                                    label="Giá"
                                    type="number"
                                    value={newProduct.price}
                                    onChange={(value) => setNewProduct({ ...newProduct, price: value })}
                                    required
                                />

                                <div style={{ marginBottom: '1rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: '#2c3e50' }}>
                                        Đơn vị <span style={{ color: '#e74c3c' }}>*</span>
                                    </label>
                                    <select
                                        value={newProduct.unit}
                                        onChange={(e) => setNewProduct({ ...newProduct, unit: e.target.value })}
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '0.75rem',
                                            border: '1px solid #bdc3c7',
                                            borderRadius: '4px',
                                            fontSize: '1rem'
                                        }}
                                    >
                                        <option>Bao</option>
                                        <option>Viên</option>
                                        <option>m3</option>
                                        <option>Tấn</option>
                                        <option>Thùng</option>
                                        <option>Tấm</option>
                                    </select>
                                </div>
                            </div>

                            <Input
                                label="Số lượng trong kho"
                                type="number"
                                value={newProduct.stock}
                                onChange={(value) => setNewProduct({ ...newProduct, stock: value })}
                                required
                            />

                            <Button type="submit" fullWidth>
                                Thêm sản phẩm
                            </Button>
                        </form>
                    </div>
                )}

                {activeTab === 'products' && (
                    <div>
                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '3rem', color: '#7f8c8d' }}>Đang tải...</div>
                        ) : products.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '3rem', color: '#7f8c8d' }}>
                                Chưa có sản phẩm nào
                            </div>
                        ) : (
                            <div style={{ display: 'grid', gap: '1rem' }}>
                                {products.map(product => (
                                    <div key={product.id} style={{
                                        backgroundColor: 'white',
                                        padding: '1.5rem',
                                        borderRadius: '8px',
                                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}>
                                        <div style={{ flex: 1 }}>
                                            <h3 style={{ margin: '0 0 0.5rem 0', color: '#2c3e50' }}>{product.name}</h3>
                                            <p style={{ margin: '0 0 0.5rem 0', color: '#7f8c8d', fontSize: '0.9rem' }}>
                                                {product.category} | Giá: {product.price.toLocaleString()}đ/{product.unit}
                                            </p>
                                            <p style={{ margin: 0, color: '#7f8c8d', fontSize: '0.9rem' }}>
                                                Kho: {product.stock} {product.unit}
                                            </p>
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button
                                                onClick={() => navigate(`/products/${product.id}`)}
                                                style={{
                                                    padding: '0.75rem 1.5rem',
                                                    backgroundColor: '#3498db',
                                                    color: 'white',
                                                    border: 'none',
                                                    borderRadius: '4px',
                                                    cursor: 'pointer',
                                                    fontSize: '0.9rem'
                                                }}
                                            >
                                                Xem
                                            </button>
                                            <button
                                                onClick={() => deleteProduct(product.id)}
                                                style={{
                                                    padding: '0.75rem 1.5rem',
                                                    backgroundColor: '#e74c3c',
                                                    color: 'white',
                                                    border: 'none',
                                                    borderRadius: '4px',
                                                    cursor: 'pointer',
                                                    fontSize: '0.9rem'
                                                }}
                                            >
                                                Xóa
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'orders' && (
                    <div>
                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '3rem', color: '#7f8c8d' }}>Đang tải...</div>
                        ) : orders.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '3rem', color: '#7f8c8d' }}>
                                Chưa có đơn hàng nào
                            </div>
                        ) : (
                            <div style={{ display: 'grid', gap: '1rem' }}>
                                {orders.map(order => (
                                    <div key={order.id} style={{
                                        backgroundColor: 'white',
                                        padding: '1.5rem',
                                        borderRadius: '8px',
                                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                            <div>
                                                <h3 style={{ margin: '0 0 0.5rem 0', color: '#2c3e50' }}>
                                                    Đơn hàng #{order.id.slice(0, 8)}
                                                </h3>
                                                <p style={{ margin: 0, color: '#7f8c8d', fontSize: '0.9rem' }}>
                                                    {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                                                </p>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2c3e50', marginBottom: '0.5rem' }}>
                                                    {order.totalAmount.toLocaleString()}đ
                                                </div>
                                                <span style={{
                                                    padding: '0.25rem 0.75rem',
                                                    borderRadius: '12px',
                                                    fontSize: '0.85rem',
                                                    backgroundColor:
                                                        order.status === 'delivered' ? '#2ecc71' :
                                                            order.status === 'cancelled' ? '#e74c3c' :
                                                                order.status === 'shipping' ? '#3498db' :
                                                                    '#f39c12',
                                                    color: 'white'
                                                }}>
                                                    {order.status === 'pending' ? 'Chờ xử lý' :
                                                        order.status === 'confirmed' ? 'Đã xác nhận' :
                                                            order.status === 'shipping' ? 'Đang giao' :
                                                                order.status === 'delivered' ? 'Đã giao' : 'Đã hủy'}
                                                </span>
                                            </div>
                                        </div>

                                        <div style={{ borderTop: '1px solid #ecf0f1', paddingTop: '1rem', marginBottom: '1rem' }}>
                                            <p style={{ margin: '0 0 0.5rem 0', color: '#7f8c8d', fontSize: '0.9rem' }}>
                                                <strong>Địa chỉ:</strong> {order.deliveryAddress}
                                            </p>
                                            {order.notes && (
                                                <p style={{ margin: 0, color: '#7f8c8d', fontSize: '0.9rem' }}>
                                                    <strong>Ghi chú:</strong> {order.notes}
                                                </p>
                                            )}
                                        </div>

                                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                            {order.status === 'pending' && (
                                                <>
                                                    <button
                                                        onClick={() => updateOrderStatus(order.id, 'confirmed')}
                                                        style={{
                                                            padding: '0.5rem 1rem',
                                                            backgroundColor: '#2ecc71',
                                                            color: 'white',
                                                            border: 'none',
                                                            borderRadius: '4px',
                                                            cursor: 'pointer',
                                                            fontSize: '0.9rem'
                                                        }}
                                                    >
                                                        Xác nhận
                                                    </button>
                                                    <button
                                                        onClick={() => updateOrderStatus(order.id, 'cancelled')}
                                                        style={{
                                                            padding: '0.5rem 1rem',
                                                            backgroundColor: '#e74c3c',
                                                            color: 'white',
                                                            border: 'none',
                                                            borderRadius: '4px',
                                                            cursor: 'pointer',
                                                            fontSize: '0.9rem'
                                                        }}
                                                    >
                                                        Hủy
                                                    </button>
                                                </>
                                            )}
                                            {order.status === 'confirmed' && (
                                                <button
                                                    onClick={() => updateOrderStatus(order.id, 'shipping')}
                                                    style={{
                                                        padding: '0.5rem 1rem',
                                                        backgroundColor: '#3498db',
                                                        color: 'white',
                                                        border: 'none',
                                                        borderRadius: '4px',
                                                        cursor: 'pointer',
                                                        fontSize: '0.9rem'
                                                    }}
                                                >
                                                    Bắt đầu giao hàng
                                                </button>
                                            )}
                                            {order.status === 'shipping' && (
                                                <button
                                                    onClick={() => updateOrderStatus(order.id, 'delivered')}
                                                    style={{
                                                        padding: '0.5rem 1rem',
                                                        backgroundColor: '#2ecc71',
                                                        color: 'white',
                                                        border: 'none',
                                                        borderRadius: '4px',
                                                        cursor: 'pointer',
                                                        fontSize: '0.9rem'
                                                    }}
                                                >
                                                    Đã giao hàng
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default StaffDashboardPage;
