import { Router, Response } from 'express';
import { authService } from '../services/authService';
import { RegisterRequest, AuthRequest } from '../../shared/types';

const router = Router();

router.post('/register', async (req, res: Response, next) => {
    try {
        const data: RegisterRequest = req.body;

        if (!data.email || !data.password || !data.name || !data.phone || !data.role) {
            res.status(400).json({ error: 'Missing required fields' });
            return;
        }

        if (!['user', 'staff', 'admin'].includes(data.role)) {
            res.status(400).json({ error: 'Invalid role' });
            return;
        }

        const result = await authService.register(data);
        res.status(201).json(result);
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ error: error.message });
        } else {
            next(error);
        }
    }
});

router.post('/login', async (req, res: Response, next) => {
    try {
        const data: AuthRequest = req.body;

        if (!data.email || !data.password) {
            res.status(400).json({ error: 'Missing email or password' });
            return;
        }

        const result = await authService.login(data);
        res.json(result);
    } catch (error) {
        if (error instanceof Error) {
            res.status(401).json({ error: error.message });
        } else {
            next(error);
        }
    }
});

router.get('/me', async (req, res: Response, next) => {
    try {
        const token = req.headers.authorization?.replace('Bearer ', '');

        if (!token) {
            res.status(401).json({ error: 'No token provided' });
            return;
        }

        const decoded = authService.verifyToken(token);
        const user = await authService.getUserById(decoded.userId);

        if (!user) {
            res.status(404).json({ error: 'User not found' });
            return;
        }

        res.json(user);
    } catch (error) {
        if (error instanceof Error) {
            res.status(401).json({ error: error.message });
        } else {
            next(error);
        }
    }
});

export default router;
