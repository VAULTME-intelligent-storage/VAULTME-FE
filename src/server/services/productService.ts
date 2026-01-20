import { v4 as uuidv4 } from 'uuid';
import { db } from '../database/db';
import { Product } from '../../shared/types';

export class ProductService {
    createProduct(sellerId: string, data: Omit<Product, 'id' | 'sellerId' | 'createdAt' | 'updatedAt'>): Product {
        const product: Product = {
            id: uuidv4(),
            sellerId,
            ...data,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        return db.createProduct(product);
    }

    getProductById(id: string): Product | undefined {
        return db.getProductById(id);
    }

    getAllProducts(): Product[] {
        return db.getProducts();
    }

    getProductsBySeller(sellerId: string): Product[] {
        return db.getProductsBySeller(sellerId);
    }

    getProductsByCategory(category: string): Product[] {
        return db.getProductsByCategory(category);
    }

    searchProducts(query: string): Product[] {
        return db.searchProducts(query);
    }

    updateProduct(id: string, sellerId: string, updates: Partial<Product>): Product {
        const product = db.getProductById(id);

        if (!product) {
            throw new Error('Product not found');
        }

        if (product.sellerId !== sellerId) {
            throw new Error('Unauthorized');
        }

        const updated = db.updateProduct(id, updates);
        if (!updated) {
            throw new Error('Failed to update product');
        }

        return updated;
    }

    deleteProduct(id: string, sellerId: string): boolean {
        const product = db.getProductById(id);

        if (!product) {
            throw new Error('Product not found');
        }

        if (product.sellerId !== sellerId) {
            throw new Error('Unauthorized');
        }

        return db.deleteProduct(id);
    }

    updateStock(id: string, quantity: number): Product {
        const product = db.getProductById(id);

        if (!product) {
            throw new Error('Product not found');
        }

        const newStock = product.stock + quantity;
        if (newStock < 0) {
            throw new Error('Insufficient stock');
        }

        const updated = db.updateProduct(id, { stock: newStock });
        if (!updated) {
            throw new Error('Failed to update stock');
        }

        return updated;
    }
}

export const productService = new ProductService();
