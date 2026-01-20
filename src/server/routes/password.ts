import { Router, Response, Request } from 'express';
import bcrypt from 'bcryptjs';
import { db } from '../database/db';
import { passwordResetService } from '../services/passwordResetService';

const router = Router();

router.post('/forgot', async (req: Request, res: Response, next) => {
    try {
        const { email } = req.body;

        if (!email) {
            res.status(400).json({ error: 'Email is required' });
            return;
        }

        const user = db.getUserByEmail(email);

        if (!user) {
            res.json({ message: 'If email exists, reset link has been sent' });
            return;
        }

        const resetToken = passwordResetService.generateResetToken(user.id);

        console.log(`Password reset token for ${email}: ${resetToken}`);
        console.log(`Reset link: http://localhost:3000/reset-password?token=${resetToken}`);

        res.json({
            message: 'If email exists, reset link has been sent',
            token: resetToken
        });
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ error: error.message });
        } else {
            next(error);
        }
    }
});

router.post('/reset', async (req: Request, res: Response, next) => {
    try {
        const { token, newPassword } = req.body;

        if (!token || !newPassword) {
            res.status(400).json({ error: 'Token and new password are required' });
            return;
        }

        if (newPassword.length < 6) {
            res.status(400).json({ error: 'Password must be at least 6 characters' });
            return;
        }

        const validation = passwordResetService.validateResetToken(token);

        if (!validation.valid || !validation.userId) {
            res.status(400).json({ error: 'Invalid or expired reset token' });
            return;
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        const updated = db.updateUser(validation.userId, {
            password: hashedPassword
        });

        if (!updated) {
            res.status(404).json({ error: 'User not found' });
            return;
        }

        passwordResetService.invalidateToken(token);

        res.json({ message: 'Password reset successful' });
    } catch (error) {
        if (error instanceof Error) {
            res.status(400).json({ error: error.message });
        } else {
            next(error);
        }
    }
});

router.post('/validate-token', async (req: Request, res: Response, next) => {
    try {
        const { token } = req.body;

        if (!token) {
            res.status(400).json({ error: 'Token is required' });
            return;
        }

        const validation = passwordResetService.validateResetToken(token);

        if (!validation.valid) {
            res.status(400).json({ error: 'Invalid or expired reset token', valid: false });
            return;
        }

        res.json({ valid: true });
    } catch (error) {
        next(error);
    }
});

export default router;
