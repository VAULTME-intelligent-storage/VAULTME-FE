import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SearchBar: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchTerm.trim())}`);
        }
    };

    return (
        <form onSubmit={handleSearch} style={{
            backgroundColor: 'white',
            width: '80%',
            maxWidth: '800px',
            height: '80px',
            borderRadius: '50px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 10px 0 30px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
            margin: '0 auto'
        }}>
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm kiếm vật liệu xây dựng."
                style={{
                    border: 'none',
                    outline: 'none',
                    fontSize: '1.2rem',
                    color: '#666',
                    flexGrow: 1
                }}
            />
            <button type="submit" style={{
                background: 'linear-gradient(to right, #6a82fb, #9b59b6)',
                color: 'white',
                border: 'none',
                padding: '15px 40px',
                borderRadius: '40px',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'transform 0.2s ease'
            }}
                onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                    e.currentTarget.style.opacity = '0.9';
                }}
                onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.opacity = '1';
                }}
            >
                Tìm kiếm
            </button>
        </form>
    );
};

export default SearchBar;