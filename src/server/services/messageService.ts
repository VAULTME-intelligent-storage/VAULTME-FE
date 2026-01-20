import { v4 as uuidv4 } from 'uuid';
import { db } from '../database/db';
import { Message } from '../../shared/types';

export class MessageService {
    createMessage(
        senderId: string,
        receiverId: string,
        content: string,
        orderId?: string
    ): Message {
        const message: Message = {
            id: uuidv4(),
            senderId,
            receiverId,
            content,
            orderId,
            createdAt: new Date(),
            read: false
        };

        return db.createMessage(message);
    }

    getMessageById(id: string): Message | undefined {
        return db.getMessageById(id);
    }

    getMessagesByUser(userId: string): Message[] {
        return db.getMessagesByUser(userId);
    }

    getConversation(user1Id: string, user2Id: string): Message[] {
        return db.getConversation(user1Id, user2Id);
    }

    markAsRead(messageId: string, userId: string): Message {
        const message = db.getMessageById(messageId);

        if (!message) {
            throw new Error('Message not found');
        }

        if (message.receiverId !== userId) {
            throw new Error('Unauthorized');
        }

        const updated = db.updateMessage(messageId, { read: true });
        if (!updated) {
            throw new Error('Failed to update message');
        }

        return updated;
    }

    deleteMessage(messageId: string, userId: string): boolean {
        const message = db.getMessageById(messageId);

        if (!message) {
            throw new Error('Message not found');
        }

        if (message.senderId !== userId) {
            throw new Error('Unauthorized');
        }

        return db.deleteMessage(messageId);
    }

    getUnreadCount(userId: string): number {
        const messages = db.getMessagesByUser(userId);
        return messages.filter(m => m.receiverId === userId && !m.read).length;
    }
}

export const messageService = new MessageService();
