import { Request, Response, NextFunction } from 'express';
import { authService } from '../services/authService';

export interface AuthRequest extends Request {
    userId?: string;
    userRole?: string;
}

export const authenticate = async (
    req: AuthRequest,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const token = req.headers.authorization?.replace('Bearer ', '');

        if (!token) {
            res.status(401).json({ error: 'No token provided' });
            return;
        }

        const decoded = authService.verifyToken(token);
        const user = await authService.getUserById(decoded.userId);

        if (!user) {
            res.status(401).json({ error: 'Invalid token' });
            return;
        }

        req.userId = user.id;
        req.userRole = user.role;
        next();
    } catch (error) {
        res.status(401).json({ error: 'Invalid token' });
    }
};

export const requireRole = (role: 'buyer' | 'seller') => {
    return (req: AuthRequest, res: Response, next: NextFunction): void => {
        if (req.userRole !== role) {
            res.status(403).json({ error: 'Forbidden' });
            return;
        }
        next();
    };
};
