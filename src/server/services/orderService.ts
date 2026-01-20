import { v4 as uuidv4 } from 'uuid';
import { db } from '../database/db';
import { Order, OrderProduct } from '../../shared/types';
import { productService } from './productService';

export class OrderService {
    createOrder(
        buyerId: string,
        products: { productId: string; quantity: number }[],
        deliveryAddress: string,
        notes?: string
    ): Order {
        let totalAmount = 0;
        const orderProducts: OrderProduct[] = [];
        let sellerId = '';

        for (const item of products) {
            const product = productService.getProductById(item.productId);

            if (!product) {
                throw new Error(`Product ${item.productId} not found`);
            }

            if (product.stock < item.quantity) {
                throw new Error(`Insufficient stock for ${product.name}`);
            }

            if (!sellerId) {
                sellerId = product.sellerId;
            } else if (sellerId !== product.sellerId) {
                throw new Error('All products must be from the same seller');
            }

            const subtotal = product.price * item.quantity;
            totalAmount += subtotal;

            orderProducts.push({
                productId: product.id,
                productName: product.name,
                quantity: item.quantity,
                price: product.price,
                subtotal
            });

            productService.updateStock(product.id, -item.quantity);
        }

        const order: Order = {
            id: uuidv4(),
            buyerId,
            sellerId,
            products: orderProducts,
            totalAmount,
            status: 'pending',
            deliveryAddress,
            notes,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        return db.createOrder(order);
    }

    getOrderById(id: string): Order | undefined {
        return db.getOrderById(id);
    }

    getOrdersByBuyer(buyerId: string): Order[] {
        return db.getOrdersByBuyer(buyerId);
    }

    getOrdersBySeller(sellerId: string): Order[] {
        return db.getOrdersBySeller(sellerId);
    }

    updateOrderStatus(
        orderId: string,
        status: Order['status'],
        userId: string,
        userRole: string
    ): Order {
        const order = db.getOrderById(orderId);

        if (!order) {
            throw new Error('Order not found');
        }

        if (userRole === 'buyer' && order.buyerId !== userId) {
            throw new Error('Unauthorized');
        }

        if (userRole === 'seller' && order.sellerId !== userId) {
            throw new Error('Unauthorized');
        }

        if (status === 'cancelled') {
            for (const item of order.products) {
                productService.updateStock(item.productId, item.quantity);
            }
        }

        const updated = db.updateOrder(orderId, { status });
        if (!updated) {
            throw new Error('Failed to update order');
        }

        return updated;
    }

    getAllOrders(): Order[] {
        return db.getOrders();
    }
}

export const orderService = new OrderService();
