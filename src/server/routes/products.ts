import { Router, Response } from 'express';
import { authenticate, requireRole, AuthRequest } from '../middleware/auth';
import { productService } from '../services/productService';

const router = Router();

router.get('/', async (req, res: Response, next) => {
    try {
        const { category, search } = req.query;

        let products;
        if (search) {
            products = productService.searchProducts(search as string);
        } else if (category) {
            products = productService.getProductsByCategory(category as string);
        } else {
            products = productService.getAllProducts();
        }

        res.json(products);
    } catch (error) {
        next(error);
    }
});

router.get('/:id', async (req, res: Response, next) => {
    try {
        const product = productService.getProductById(req.params.id);

        if (!product) {
            res.status(404).json({ error: 'Product not found' });
            return;
        }

        res.json(product);
    } catch (error) {
        next(error);
    }
});

router.post('/', authenticate, requireRole('seller'), async (req: AuthRequest, res: Response, next) => {
    try {
        const { name, category, description, price, unit, stock, images, specifications } = req.body;

        if (!name || !category || !description || !price || !unit || stock === undefined) {
            res.status(400).json({ error: 'Missing required fields' });
            return;
        }

        const product = productService.createProduct(req.userId!, {
            name,
            category,
            description,
            price: parseFloat(price),
            unit,
            stock: parseInt(stock),
            images: images || [],
            specifications: specifications || {}
        });

        res.status(201).json(product);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ error: error.message });
        } else {
            next(error);
        }
    }
});

router.put('/:id', authenticate, requireRole('seller'), async (req: AuthRequest, res: Response, next) => {
    try {
        const updates = req.body;
        const product = productService.updateProduct(req.params.id, req.userId!, updates);
        res.json(product);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ error: error.message });
        } else {
            next(error);
        }
    }
});

router.delete('/:id', authenticate, requireRole('seller'), async (req: AuthRequest, res: Response, next) => {
    try {
        const success = productService.deleteProduct(req.params.id, req.userId!);

        if (success) {
            res.status(204).send();
        } else {
            res.status(404).json({ error: 'Product not found' });
        }
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ error: error.message });
        } else {
            next(error);
        }
    }
});

router.get('/seller/my-products', authenticate, requireRole('seller'), async (req: AuthRequest, res: Response, next) => {
    try {
        const products = productService.getProductsBySeller(req.userId!);
        res.json(products);
    } catch (error) {
        next(error);
    }
});

export default router;
