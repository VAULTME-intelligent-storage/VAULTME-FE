export const CATEGORIES = [
    'Xi măng',
    'Cát',
    'Sỏi đá',
    'Gạch',
    'Thép',
    'Ống nước',
    'Sơn',
    'Gỗ',
    'Ngói',
    'Khác'
];

export const UNITS = [
    'kg',
    'tấn',
    'm³',
    'm²',
    'm',
    'viên',
    'bao',
    'thùng',
    'cái'
];

export const ORDER_STATUS = {
    PENDING: 'pending',
    CONFIRMED: 'confirmed',
    SHIPPING: 'shipping',
    DELIVERED: 'delivered',
    CANCELLED: 'cancelled'
} as const;

export const USER_ROLES = {
    BUYER: 'buyer',
    SELLER: 'seller'
} as const;

// Theme constants for easy customization
export const PAGE_BACKGROUND_COLOR = '#eef3bf';
