import { User, Product, Order, Message } from '../../shared/types';
import bcrypt from 'bcryptjs';

class Database {
    private users: Map<string, User> = new Map();
    private products: Map<string, Product> = new Map();
    private orders: Map<string, Order> = new Map();
    private messages: Map<string, Message> = new Map();

    getUsers(): User[] {
        return Array.from(this.users.values());
    }

    getUserById(id: string): User | undefined {
        return this.users.get(id);
    }

    getUserByEmail(email: string): User | undefined {
        return this.getUsers().find(u => u.email === email);
    }

    createUser(user: User): User {
        this.users.set(user.id, user);
        return user;
    }

    updateUser(id: string, updates: Partial<User>): User | undefined {
        const user = this.users.get(id);
        if (!user) return undefined;
        const updated = { ...user, ...updates };
        this.users.set(id, updated);
        return updated;
    }

    deleteUser(id: string): boolean {
        return this.users.delete(id);
    }

    getProducts(): Product[] {
        return Array.from(this.products.values());
    }

    getProductById(id: string): Product | undefined {
        return this.products.get(id);
    }

    getProductsBySeller(sellerId: string): Product[] {
        return this.getProducts().filter(p => p.sellerId === sellerId);
    }

    getProductsByCategory(category: string): Product[] {
        return this.getProducts().filter(p => p.category === category);
    }

    createProduct(product: Product): Product {
        this.products.set(product.id, product);
        return product;
    }

    updateProduct(id: string, updates: Partial<Product>): Product | undefined {
        const product = this.products.get(id);
        if (!product) return undefined;
        const updated = { ...product, ...updates, updatedAt: new Date() };
        this.products.set(id, updated);
        return updated;
    }

    deleteProduct(id: string): boolean {
        return this.products.delete(id);
    }

    getOrders(): Order[] {
        return Array.from(this.orders.values());
    }

    getOrderById(id: string): Order | undefined {
        return this.orders.get(id);
    }

    getOrdersByBuyer(buyerId: string): Order[] {
        return this.getOrders().filter(o => o.buyerId === buyerId);
    }

    getOrdersBySeller(sellerId: string): Order[] {
        return this.getOrders().filter(o => o.sellerId === sellerId);
    }

    createOrder(order: Order): Order {
        this.orders.set(order.id, order);
        return order;
    }

    updateOrder(id: string, updates: Partial<Order>): Order | undefined {
        const order = this.orders.get(id);
        if (!order) return undefined;
        const updated = { ...order, ...updates, updatedAt: new Date() };
        this.orders.set(id, updated);
        return updated;
    }

    deleteOrder(id: string): boolean {
        return this.orders.delete(id);
    }

    getMessages(): Message[] {
        return Array.from(this.messages.values());
    }

    getMessageById(id: string): Message | undefined {
        return this.messages.get(id);
    }

    getMessagesByUser(userId: string): Message[] {
        return this.getMessages().filter(
            m => m.senderId === userId || m.receiverId === userId
        );
    }

    getConversation(user1Id: string, user2Id: string): Message[] {
        return this.getMessages().filter(
            m =>
                (m.senderId === user1Id && m.receiverId === user2Id) ||
                (m.senderId === user2Id && m.receiverId === user1Id)
        );
    }

    createMessage(message: Message): Message {
        this.messages.set(message.id, message);
        return message;
    }

    updateMessage(id: string, updates: Partial<Message>): Message | undefined {
        const message = this.messages.get(id);
        if (!message) return undefined;
        const updated = { ...message, ...updates };
        this.messages.set(id, updated);
        return updated;
    }

    deleteMessage(id: string): boolean {
        return this.messages.delete(id);
    }

    searchProducts(query: string): Product[] {
        const lowerQuery = query.toLowerCase();
        return this.getProducts().filter(p =>
            p.name.toLowerCase().includes(lowerQuery) ||
            p.description.toLowerCase().includes(lowerQuery) ||
            p.category.toLowerCase().includes(lowerQuery)
        );
    }
}

export const db = new Database();

const initSampleData = async () => {
    const hashedPassword = await bcrypt.hash('123456', 10);

    db.createUser({
        id: 'user-admin-1',
        name: 'Admin System',
        email: 'admin@example.com',
        password: hashedPassword,
        phone: '0900000001',
        role: 'admin',
        createdAt: new Date()
    });

    db.createUser({
        id: 'user-staff-1',
        name: 'Nguyễn Văn Quản',
        email: 'staff@example.com',
        password: hashedPassword,
        phone: '0900000002',
        role: 'staff',
        createdAt: new Date()
    });

    db.createUser({
        id: 'user-user-1',
        name: 'Trần Thị Mua',
        email: 'user@example.com',
        password: hashedPassword,
        phone: '0900000003',
        role: 'user',
        createdAt: new Date()
    });
};

initSampleData();
