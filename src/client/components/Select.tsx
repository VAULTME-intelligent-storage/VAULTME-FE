import React from 'react';

interface SelectProps {
    value: string;
    onChange: (value: string) => void;
    options: { value: string; label: string }[];
    placeholder?: string;
    label?: string;
    required?: boolean;
    disabled?: boolean;
}

const Select: React.FC<SelectProps> = ({
    value,
    onChange,
    options,
    placeholder,
    label,
    required = false,
    disabled = false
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
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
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
                    cursor: disabled ? 'not-allowed' : 'pointer'
                }}
                onFocus={(e) => {
                    if (!disabled) {
                        e.currentTarget.style.borderColor = '#3498db';
                    }
                }}
                onBlur={(e) => {
                    e.currentTarget.style.borderColor = '#bdc3c7';
                }}
            >
                {placeholder && <option value="">{placeholder}</option>}
                {options.map(option => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default Select;
