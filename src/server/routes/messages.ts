import { Router, Response } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth';
import { messageService } from '../services/messageService';

const router = Router();

router.post('/', authenticate, async (req: AuthRequest, res: Response, next) => {
    try {
        const { receiverId, content, orderId } = req.body;

        if (!receiverId || !content) {
            res.status(400).json({ error: 'Receiver and content are required' });
            return;
        }

        const message = messageService.createMessage(
            req.userId!,
            receiverId,
            content,
            orderId
        );

        res.status(201).json(message);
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
        const messages = messageService.getMessagesByUser(req.userId!);
        res.json(messages);
    } catch (error) {
        next(error);
    }
});

router.get('/conversation/:userId', authenticate, async (req: AuthRequest, res: Response, next) => {
    try {
        const messages = messageService.getConversation(req.userId!, req.params.userId);
        res.json(messages);
    } catch (error) {
        next(error);
    }
});

router.patch('/:id/read', authenticate, async (req: AuthRequest, res: Response, next) => {
    try {
        const message = messageService.markAsRead(req.params.id, req.userId!);
        res.json(message);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ error: error.message });
        } else {
            next(error);
        }
    }
});

router.delete('/:id', authenticate, async (req: AuthRequest, res: Response, next) => {
    try {
        const success = messageService.deleteMessage(req.params.id, req.userId!);

        if (success) {
            res.status(204).send();
        } else {
            res.status(404).json({ error: 'Message not found' });
        }
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ error: error.message });
        } else {
            next(error);
        }
    }
});

router.get('/unread/count', authenticate, async (req: AuthRequest, res: Response, next) => {
    try {
        const count = messageService.getUnreadCount(req.userId!);
        res.json({ count });
    } catch (error) {
        next(error);
    }
});

export default router;
