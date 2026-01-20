import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import Button from '../components/Button';
import { Message } from '../../shared/types';

const MessagesPage: React.FC = () => {
    const { token } = useContext(AuthContext);
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/messages', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                setMessages(data);
            }
        } catch (error) {
            console.error('Failed to fetch messages:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('vi-VN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem' }}>
                <p>Đang tải tin nhắn...</p>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#2c3e50' }}>
                Tin nhắn
            </h1>

            {messages.length === 0 ? (
                <div style={{
                    backgroundColor: 'white',
                    padding: '4rem 2rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    textAlign: 'center'
                }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>💬</div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#2c3e50' }}>
                        Chưa có tin nhắn nào
                    </h2>
                    <p style={{ color: '#7f8c8d' }}>
                        Bạn chưa có tin nhắn nào
                    </p>
                </div>
            ) : (
                <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                    {messages.map(message => (
                        <div
                            key={message.id}
                            style={{
                                padding: '1.5rem',
                                borderBottom: '1px solid #ecf0f1',
                                backgroundColor: message.read ? 'white' : '#eef6fc'
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ fontWeight: message.read ? 'normal' : 'bold', color: '#2c3e50' }}>
                                    ID: {message.senderId.substring(0, 8)}
                                </span>
                                <span style={{ color: '#7f8c8d', fontSize: '0.9rem' }}>
                                    {formatDate(message.createdAt)}
                                </span>
                            </div>
                            <p style={{ color: '#34495e', lineHeight: '1.5' }}>{message.content}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MessagesPage;
