import React from 'react';

interface ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset';
    variant?: 'primary' | 'secondary' | 'danger' | 'success';
    disabled?: boolean;
    fullWidth?: boolean;
    style?: React.CSSProperties;
}

const Button: React.FC<ButtonProps> = ({
    children,
    onClick,
    type = 'button',
    variant = 'primary',
    disabled = false,
    fullWidth = false,
    style
}) => {
    const getBackgroundColor = () => {
        switch (variant) {
            case 'primary': return '#3498db';
            case 'secondary': return '#95a5a6';
            case 'danger': return '#e74c3c';
            case 'success': return '#27ae60';
            default: return '#3498db';
        }
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            style={{
                backgroundColor: disabled ? '#bdc3c7' : getBackgroundColor(),
                color: 'white',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: '4px',
                fontSize: '1rem',
                cursor: disabled ? 'not-allowed' : 'pointer',
                width: fullWidth ? '100%' : 'auto',
                transition: 'opacity 0.2s',
                opacity: disabled ? 0.6 : 1,
                ...style
            }}
            onMouseEnter={(e) => {
                if (!disabled) {
                    e.currentTarget.style.opacity = '0.9';
                }
            }}
            onMouseLeave={(e) => {
                if (!disabled) {
                    e.currentTarget.style.opacity = '1';
                }
            }}
        >
            {children}
        </button>
    );
};

export default Button;
