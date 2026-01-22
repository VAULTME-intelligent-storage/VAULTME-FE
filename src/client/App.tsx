import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './contexts/AuthContext';
import { CartContext } from './contexts/CartContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import OrdersPage from './pages/OrdersPage';
import OrderDetailPage from './pages/OrderDetailPage';
import MessagesPage from './pages/MessagesPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import StaffDashboardPage from './pages/StaffDashboardPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import { User, CartItem } from '../shared/types';

const App: React.FC = () => {
    const [user, setUser] = useState<Omit<User, 'password'> | null>(null);
    const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initialize = async () => {
            if (token) {
                await fetchUser();
            }
            await loadCart();
            setLoading(false);
        };
        initialize();

        const handleBeforeUnload = () => {
            localStorage.removeItem('token');
            localStorage.removeItem('cart');
        };

        window.addEventListener('beforeunload', handleBeforeUnload);

        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
    }, [token]);

    const fetchUser = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/auth/me', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.ok) {
                const userData = await response.json();
                setUser(userData);
            } else {
                logout();
            }
        } catch (error) {
            console.error('Failed to fetch user:', error);
            logout();
        }
    };

    const login = (newToken: string, userData: Omit<User, 'password'>) => {
        localStorage.setItem('token', newToken);
        setToken(newToken);
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    };

    const loadCart = async () => {
        const savedCart = localStorage.getItem('cart');
        const parsedCart = savedCart ? JSON.parse(savedCart) : [];
        const validItems: CartItem[] = [];

        for (const item of parsedCart) {
            if (item.quantity > 0) {
                try {
                    const response = await fetch(`http://localhost:5000/api/products/${item.productId}`);
                    if (response.ok) {
                        validItems.push(item);
                    }
                } catch (error) {
                    console.error('Failed to validate product:', error);
                }
            }
        }

        setCartItems(validItems);
        localStorage.setItem('cart', JSON.stringify(validItems));
    };

    const saveCart = (items: CartItem[]) => {
        localStorage.setItem('cart', JSON.stringify(items));
        setCartItems(items);
    };

    const addToCart = (productId: string, quantity: number) => {
        const existingItem = cartItems.find(item => item.productId === productId);

        if (existingItem) {
            const updatedItems = cartItems.map(item =>
                item.productId === productId
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            );
            saveCart(updatedItems);
        } else {
            saveCart([...cartItems, { productId, quantity }]);
        }
    };

    const updateCartItem = (productId: string, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            const updatedItems = cartItems.map(item =>
                item.productId === productId ? { ...item, quantity } : item
            );
            saveCart(updatedItems);
        }
    };

    const removeFromCart = (productId: string) => {
        const updatedItems = cartItems.filter(item => item.productId !== productId);
        saveCart(updatedItems);
    };

    const clearCart = () => {
        saveCart([]);
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            <CartContext.Provider value={{
                cartItems,
                addToCart,
                updateCartItem,
                removeFromCart,
                clearCart
            }}>
                <Router>
                    <Routes>
                        <Route path="/" element={<Layout />}>
                            <Route index element={<HomePage />} />
                            <Route path="login" element={!user ? <LoginPage /> : <Navigate to="/" />} />
                            <Route path="register" element={!user ? <RegisterPage /> : <Navigate to="/" />} />
                            <Route path="forgot-password" element={!user ? <ForgotPasswordPage /> : <Navigate to="/" />} />
                            <Route path="reset-password" element={!user ? <ResetPasswordPage /> : <Navigate to="/" />} />
                            <Route path="products" element={<ProductsPage />} />
                            <Route path="products/:id" element={<ProductDetailPage />} />
                            <Route path="cart" element={user && user.role === 'user' ? <CartPage /> : <Navigate to="/login" />} />
                            <Route path="orders" element={user ? <OrdersPage /> : <Navigate to="/login" />} />
                            <Route path="orders/:id" element={user ? <OrderDetailPage /> : <Navigate to="/login" />} />
                            <Route path="messages" element={user ? <MessagesPage /> : <Navigate to="/login" />} />

                            <Route path="admin">
                                <Route index element={user?.role === 'admin' ? <AdminDashboardPage /> : <Navigate to="/" />} />
                            </Route>

                            <Route path="staff">
                                <Route index element={user?.role === 'staff' ? <StaffDashboardPage /> : <Navigate to="/" />} />
                            </Route>
                        </Route>
                    </Routes>
                </Router>
            </CartContext.Provider>
        </AuthContext.Provider>
    );
};

export default App;
