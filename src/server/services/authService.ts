import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../database/db';
import { User, AuthRequest, RegisterRequest, AuthResponse } from '../../shared/types';

const JWT_SECRET = process.env.JWT_SECRET || 'default-secret-key';

export class AuthService {
    async register(data: RegisterRequest): Promise<AuthResponse> {
        const existingUser = db.getUserByEmail(data.email);
        if (existingUser) {
            throw new Error('Email đã tồn tại');
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);

        const user: User = {
            id: uuidv4(),
            email: data.email,
            password: hashedPassword,
            name: data.name,
            phone: data.phone,
            role: (data.role || 'user') as 'user' | 'staff' | 'admin',
            address: data.address,
            createdAt: new Date()
        };

        db.createUser(user);

        const token = this.generateToken(user.id);
        const { password, ...userWithoutPassword } = user;

        return { token, user: userWithoutPassword };
    }

    async login(data: AuthRequest): Promise<AuthResponse> {
        const user = db.getUserByEmail(data.email);
        if (!user) {
            throw new Error('Email hoặc mật khẩu không đúng');
        }

        const isValidPassword = await bcrypt.compare(data.password, user.password);
        if (!isValidPassword) {
            throw new Error('Email hoặc mật khẩu không đúng');
        }

        const token = this.generateToken(user.id);
        const { password, ...userWithoutPassword } = user;

        return { token, user: userWithoutPassword };
    }

    generateToken(userId: string): string {
        return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
    }

    verifyToken(token: string): { userId: string } {
        try {
            return jwt.verify(token, JWT_SECRET) as { userId: string };
        } catch (error) {
            throw new Error('Token không hợp lệ');
        }
    }

    async getUserById(userId: string): Promise<Omit<User, 'password'> | null> {
        const user = db.getUserById(userId);
        if (!user) return null;

        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }
}

export const authService = new AuthService();
