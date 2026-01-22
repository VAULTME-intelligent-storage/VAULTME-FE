import { Router, Response, Request } from 'express';
import bcrypt from 'bcryptjs';
import { db } from '../database/db';
import { passwordResetService } from '../services/passwordResetService';

const router = Router();

router.post('/forgot', async (req: Request, res: Response, next) => {
    try {
        const { email } = req.body;

        if (!email) {
            res.status(400).json({ error: 'Email là bắt buộc' });
            return;
        }

        const user = db.getUserByEmail(email);

        if (!user) {
            res.json({ message: 'Nếu email tồn tại, link đặt lại mật khẩu đã được gửi' });
            return;
        }

        const resetToken = passwordResetService.generateResetToken(user.id);

        console.log(`Password reset token for ${email}: ${resetToken}`);
        console.log(`Reset link: http://localhost:3000/reset-password?token=${resetToken}`);

        res.json({
            message: 'Nếu email tồn tại, link đặt lại mật khẩu đã được gửi',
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
            res.status(400).json({ error: 'Token và mật khẩu mới là bắt buộc' });
            return;
        }

        if (newPassword.length < 6) {
            res.status(400).json({ error: 'Mật khẩu phải có ít nhất 6 ký tự' });
            return;
        }

        const validation = passwordResetService.validateResetToken(token);

        if (!validation.valid || !validation.userId) {
            res.status(400).json({ error: 'Token không hợp lệ hoặc đã hết hạn' });
            return;
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        const updated = db.updateUser(validation.userId, {
            password: hashedPassword
        });

        if (!updated) {
            res.status(404).json({ error: 'Không tìm thấy người dùng' });
            return;
        }

        passwordResetService.invalidateToken(token);

        res.json({ message: 'Đặt lại mật khẩu thành công' });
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
            res.status(400).json({ error: 'Token là bắt buộc' });
            return;
        }

        const validation = passwordResetService.validateResetToken(token);

        if (!validation.valid) {
            res.status(400).json({ error: 'Token không hợp lệ hoặc đã hết hạn', valid: false });
            return;
        }

        res.json({ valid: true });
    } catch (error) {
        next(error);
    }
});

export default router;
