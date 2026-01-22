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
        name: 'Nguyen Van A',
        email: 'user@example.com',
        password: hashedPassword,
        phone: '0900000003',
        role: 'user',
        createdAt: new Date()
    });

    // Thêm nhiều sản phẩm giả
    const sampleProducts = [
        // Xi măng và bê tông
        {
            id: 'prod-1',
            sellerId: 'user-staff-1',
            name: 'Xi măng Portland PC40',
            category: 'Xi măng & Bê tông',
            description: 'Xi măng Portland chất lượng cao, phù hợp cho các công trình dân dụng và công nghiệp. Độ bền cao, thời gian ninh kết hợp lý.',
            price: 95000,
            unit: 'bao',
            stock: 500,
            images: ['https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=400'],
            specifications: {
                'Khối lượng': '50kg/bao',
                'Độ bền nén': '40 MPa',
                'Thời gian ninh kết': '45-60 phút',
                'Xuất xứ': 'Việt Nam'
            },
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 'prod-2',
            sellerId: 'user-staff-1',
            name: 'Cát vàng xây dựng',
            category: 'Cát & Đá',
            description: 'Cát vàng tự nhiên, sạch sẽ, không lẫn tạp chất. Phù hợp cho công tác trát tường, đổ bê tông.',
            price: 280000,
            unit: 'm³',
            stock: 200,
            images: ['https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400'],
            specifications: {
                'Loại cát': 'Cát vàng',
                'Độ tinh khiết': '98%',
                'Kích thước hạt': '0.1-2mm',
                'Độ ẩm': '< 5%'
            },
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 'prod-3',
            sellerId: 'user-staff-1',
            name: 'Gạch đỏ Tuynel',
            category: 'Gạch & Ngói',
            description: 'Gạch đỏ nung chất lượng cao, kích thước chuẩn, độ bền vượt trội. Phù hợp cho xây dựng nhà ở.',
            price: 1200,
            unit: 'viên',
            stock: 10000,
            images: ['https://images.unsplash.com/photo-1590845947670-c009801ffa74?w=400'],
            specifications: {
                'Kích thước': '220x105x55mm',
                'Trọng lượng': '2.8kg/viên',
                'Độ bền nén': '100 kg/cm²',
                'Hấp thụ nước': '< 15%'
            },
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 'prod-4',
            sellerId: 'user-staff-1',
            name: 'Thép hình C200x75',
            category: 'Thép & Kim loại',
            description: 'Thép hình chữ C, chất lượng cao từ thép cuộn nguội. Sử dụng cho khung nhà, kèo đà.',
            price: 185000,
            unit: 'kg',
            stock: 3000,
            images: ['https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400'],
            specifications: {
                'Chiều cao': '200mm',
                'Chiều rộng': '75mm',
                'Độ dày': '2.5mm',
                'Chiều dài': '6m',
                'Trọng lượng': '24.2 kg/m'
            },
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 'prod-5',
            sellerId: 'user-staff-1',
            name: 'Sơn nước nội thất Dulux',
            category: 'Sơn & Vật liệu hoàn thiện',
            description: 'Sơn nước cao cấp Dulux, màu trắng tinh khôi, dễ thi công, độ phủ cao, mùi nhẹ.',
            price: 320000,
            unit: 'thùng',
            stock: 150,
            images: ['https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400'],
            specifications: {
                'Dung tích': '5L/thùng',
                'Độ phủ': '12-14 m²/L',
                'Thời gian khô': '2-4 giờ',
                'Độ bóng': 'Matt',
                'Màu sắc': 'Trắng tinh'
            },
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 'prod-6',
            sellerId: 'user-staff-1',
            name: 'Đá 1x2 xây dựng',
            category: 'Cát & Đá',
            description: 'Đá 1x2 (đá dăm) chất lượng cao, sạch sẽ, không lẫn đất sét. Phù hợp cho đổ bê tông.',
            price: 350000,
            unit: 'm³',
            stock: 180,
            images: ['https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400'],
            specifications: {
                'Kích thước': '10-20mm',
                'Độ tinh khiết': '95%',
                'Tỷ trọng': '2.6-2.7 g/cm³',
                'Độ ẩm': '< 3%'
            },
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 'prod-7',
            sellerId: 'user-staff-1',
            name: 'Ngói màu đỏ Thái Lan',
            category: 'Gạch & Ngói',
            description: 'Ngói màu đỏ Thái Lan, chất lượng cao, độ bền màu vượt trội, chống thấm nước tốt.',
            price: 8500,
            unit: 'm²',
            stock: 5000,
            images: ['https://images.unsplash.com/photo-1590845947670-c009801ffa74?w=400'],
            specifications: {
                'Kích thước': '420x330mm',
                'Độ dày': '4.5mm',
                'Trọng lượng': '3.2 kg/m²',
                'Độ bền': '30 năm',
                'Màu sắc': 'Đỏ'
            },
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 'prod-8',
            sellerId: 'user-staff-1',
            name: 'Cửa gỗ công nghiệp',
            category: 'Cửa & Cửa sổ',
            description: 'Cửa gỗ công nghiệp MDF phủ melamine, thiết kế hiện đại, độ bền cao, giá cạnh tranh.',
            price: 2850000,
            unit: 'cái',
            stock: 50,
            images: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400'],
            specifications: {
                'Kích thước': '2000x800mm',
                'Chất liệu': 'MDF phủ melamine',
                'Độ dày': '40mm',
                'Bảo hành': '2 năm',
                'Màu sắc': 'Gỗ sồi'
            },
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 'prod-9',
            sellerId: 'user-staff-1',
            name: 'Ống nước PPR PN20',
            category: 'Ống & Phụ kiện',
            description: 'Ống nước PPR chất lượng cao, chịu nhiệt tốt, không gỉ sét, tuổi thọ lâu dài.',
            price: 45000,
            unit: 'm',
            stock: 1000,
            images: ['https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400'],
            specifications: {
                'Đường kính': '20mm',
                'Áp suất': 'PN20 (20 bar)',
                'Nhiệt độ': '-20°C đến 95°C',
                'Tiêu chuẩn': 'ISO 15874',
                'Màu sắc': 'Xanh dương'
            },
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 'prod-10',
            sellerId: 'user-staff-1',
            name: 'Đèn LED trần 18W',
            category: 'Điện & Chiếu sáng',
            description: 'Đèn LED trần cao cấp, tiết kiệm điện, ánh sáng dịu mắt, tuổi thọ cao.',
            price: 285000,
            unit: 'cái',
            stock: 200,
            images: ['https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=400'],
            specifications: {
                'Công suất': '18W',
                'Đèn tương đương': '150W đèn huỳnh quang',
                'Chỉ số hoàn màu': 'Ra > 80',
                'Tuổi thọ': '50,000 giờ',
                'Điện áp': '220V'
            },
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 'prod-11',
            sellerId: 'user-staff-1',
            name: 'Vữa xây trát tường',
            category: 'Vữa & Keo dán',
            description: 'Vữa xây trát tường chất lượng cao, dễ thi công, độ bám dính tốt, không nứt.',
            price: 185000,
            unit: 'bao',
            stock: 300,
            images: ['https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=400'],
            specifications: {
                'Khối lượng': '25kg/bao',
                'Tỷ lệ trộn': '1:4 (vữa:cát)',
                'Thời gian sử dụng': '3 giờ',
                'Độ dày lớp': '5-20mm',
                'Độ bền': 'M5'
            },
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 'prod-12',
            sellerId: 'user-staff-1',
            name: 'Mái tôn lạnh 0.4mm',
            category: 'Tôn & Kim loại mỏng',
            description: 'Mái tôn lạnh chất lượng cao, chống gỉ sét, độ bền màu vượt trội, cách nhiệt tốt.',
            price: 125000,
            unit: 'm²',
            stock: 800,
            images: ['https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400'],
            specifications: {
                'Độ dày': '0.4mm',
                'Chiều rộng': '900mm',
                'Chiều dài': '2-6m',
                'Trọng lượng': '4.5 kg/m²',
                'Bảo hành': '10 năm'
            },
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 'prod-13',
            sellerId: 'user-staff-1',
            name: 'Gạch lát nền porcelain',
            category: 'Gạch & Ngói',
            description: 'Gạch lát nền porcelain cao cấp, độ cứng cao, chống trơn trượt, dễ vệ sinh.',
            price: 285000,
            unit: 'm²',
            stock: 400,
            images: ['https://images.unsplash.com/photo-1590845947670-c009801ffa74?w=400'],
            specifications: {
                'Kích thước': '600x600mm',
                'Độ dày': '10mm',
                'Độ bền': 'Grade 5',
                'Hấp thụ nước': '< 0.5%',
                'Độ bóng': 'Matt'
            },
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 'prod-14',
            sellerId: 'user-staff-1',
            name: 'Cửa nhôm kính',
            category: 'Cửa & Cửa sổ',
            description: 'Cửa nhôm kính cao cấp, thiết kế hiện đại, cách nhiệt tốt, độ bền cao.',
            price: 4250000,
            unit: 'cái',
            stock: 30,
            images: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400'],
            specifications: {
                'Kích thước': '2000x1000mm',
                'Chất liệu': 'Nhôm định hình',
                'Kính': 'Kính tempered 8mm',
                'Màu sắc': 'Trắng',
                'Bảo hành': '5 năm'
            },
            createdAt: new Date(),
            updatedAt: new Date()
        },
        {
            id: 'prod-15',
            sellerId: 'user-staff-1',
            name: 'Bơm nước gia đình',
            category: 'Điện & Chiếu sáng',
            description: 'Bơm nước gia đình chất lượng cao, tiết kiệm điện, độ ồn thấp, dễ lắp đặt.',
            price: 1850000,
            unit: 'cái',
            stock: 25,
            images: ['https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400'],
            specifications: {
                'Công suất': '0.5HP',
                'Lưu lượng': '35 L/phút',
                'Cột áp': '30m',
                'Điện áp': '220V',
                'Bảo hành': '1 năm'
            } as Record<string, string>,
            createdAt: new Date(),
            updatedAt: new Date()
        }
    ];

    sampleProducts.forEach(product => {
        db.createProduct(product);
    });
};

initSampleData();
