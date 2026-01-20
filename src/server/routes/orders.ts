import { Router, Response } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth';
import { orderService } from '../services/orderService';
import { Order } from '../../shared/types';

const router = Router();

router.post('/', authenticate, async (req: AuthRequest, res: Response, next) => {
    try {
        const { products, deliveryAddress, notes } = req.body;

        if (!products || !Array.isArray(products) || products.length === 0) {
            res.status(400).json({ error: 'Products are required' });
            return;
        }

        if (!deliveryAddress) {
            res.status(400).json({ error: 'Delivery address is required' });
            return;
        }

        const order = orderService.createOrder(
            req.userId!,
            products,
            deliveryAddress,
            notes
        );

        res.status(201).json(order);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ error: error.message });
        } else {
            next(error);
        }
    }
});

router.get('/', authenticate, async (req: AuthRequest, res: Response, next) => {
    try {
        let orders: Order[] = [];

        if (req.userRole === 'buyer') {
            orders = orderService.getOrdersByBuyer(req.userId!);
        } else if (req.userRole === 'seller') {
            orders = orderService.getOrdersBySeller(req.userId!);
        }

        res.json(orders);
    } catch (error) {
        next(error);
    }
});

router.get('/:id', authenticate, async (req: AuthRequest, res: Response, next) => {
    try {
        const order = orderService.getOrderById(req.params.id);

        if (!order) {
            res.status(404).json({ error: 'Order not found' });
            return;
        }

        if (order.buyerId !== req.userId && order.sellerId !== req.userId) {
            res.status(403).json({ error: 'Forbidden' });
            return;
        }

        res.json(order);
    } catch (error) {
        next(error);
    }
});

router.patch('/:id/status', authenticate, async (req: AuthRequest, res: Response, next) => {
    try {
        const { status } = req.body;

        if (!status) {
            res.status(400).json({ error: 'Status is required' });
            return;
        }

        const order = orderService.updateOrderStatus(
            req.params.id,
            status,
            req.userId!,
            req.userRole!
        );

        res.json(order);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ error: error.message });
        } else {
            next(error);
        }
    }
});

export default router;
