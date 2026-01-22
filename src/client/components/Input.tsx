import React from 'react';

interface InputProps {
    type?: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    label?: string;
    required?: boolean;
    disabled?: boolean;
    style?: React.CSSProperties;
}

const Input: React.FC<InputProps> = ({
    type = 'text',
    value,
    onChange,
    placeholder,
    label,
    required = false,
    disabled = false,
    style
}) => {
    return (
        <div style={{ marginBottom: '1rem' }}>
            {label && (
                <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    fontWeight: '500',
                    color: '#2c3e50'
                }}>
                    {label}
                    {required && <span style={{ color: '#e74c3c' }}> *</span>}
                </label>
            )}
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                required={required}
                disabled={disabled}
                style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #bdc3c7',
                    borderRadius: '4px',
                    fontSize: '1rem',
                    outline: 'none',
                    backgroundColor: disabled ? '#ecf0f1' : 'white',
                    cursor: disabled ? 'not-allowed' : 'text',
                    ...style
                }}
                onFocus={(e) => {
                    if (!disabled) {
                        e.currentTarget.style.borderColor = '#3498db';
                    }
                }}
                onBlur={(e) => {
                    e.currentTarget.style.borderColor = '#bdc3c7';
                }}
            />
        </div>
    );
};

export default Input;
