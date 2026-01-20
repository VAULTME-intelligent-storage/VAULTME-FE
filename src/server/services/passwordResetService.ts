import { v4 as uuidv4 } from 'uuid';

interface PasswordResetToken {
    userId: string;
    token: string;
    expiresAt: Date;
}

class PasswordResetService {
    private tokens: Map<string, PasswordResetToken> = new Map();

    generateResetToken(userId: string): string {
        const token = uuidv4();
        const expiresAt = new Date();
        expiresAt.setHours(expiresAt.getHours() + 1);

        this.tokens.set(token, { userId, token, expiresAt });

        return token;
    }

    validateResetToken(token: string): { valid: boolean; userId?: string } {
        const resetToken = this.tokens.get(token);

        if (!resetToken) {
            return { valid: false };
        }

        if (new Date() > resetToken.expiresAt) {
            this.tokens.delete(token);
            return { valid: false };
        }

        return { valid: true, userId: resetToken.userId };
    }

    invalidateToken(token: string): void {
        this.tokens.delete(token);
    }

    cleanupExpiredTokens(): void {
        const now = new Date();
        for (const [token, data] of this.tokens.entries()) {
            if (now > data.expiresAt) {
                this.tokens.delete(token);
            }
        }
    }
}

export const passwordResetService = new PasswordResetService();

setInterval(() => {
    passwordResetService.cleanupExpiredTokens();
}, 15 * 60 * 1000);
