export interface User {
    id: string;
    email: string;
    password: string;
    name: string;
    phone: string;
    role: 'user' | 'staff' | 'admin';
    address?: string;
    createdAt: Date;
}

export interface Product {
    id: string;
    sellerId: string;
    name: string;
    category: string;
    description: string;
    price: number;
    unit: string;
    stock: number;
    images: string[];
    specifications: Record<string, string>;
    createdAt: Date;
    updatedAt: Date;
}

export interface Order {
    id: string;
    buyerId: string;
    sellerId: string;
    products: OrderProduct[];
    totalAmount: number;
    status: 'pending' | 'confirmed' | 'shipping' | 'delivered' | 'cancelled';
    deliveryAddress: string;
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface OrderProduct {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    subtotal: number;
}

export interface Message {
    id: string;
    orderId?: string;
    senderId: string;
    receiverId: string;
    content: string;
    createdAt: Date;
    read: boolean;
}

export interface AuthRequest {
    email: string;
    password: string;
}

export interface RegisterRequest extends AuthRequest {
    name: string;
    phone: string;
    role?: 'user' | 'staff' | 'admin';
    address?: string;
}

export interface AuthResponse {
    token: string;
    user: Omit<User, 'password'>;
}

export interface CartItem {
    productId: string;
    quantity: number;
}
