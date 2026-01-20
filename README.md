# Sàn Vật Liệu Xây Dựng

Nền tảng kết nối người mua và người bán vật liệu xây dựng trực tuyến.

## Tính năng

### Người mua
- Xem danh sách sản phẩm vật liệu xây dựng
- Tìm kiếm và lọc sản phẩm theo danh mục
- Thêm sản phẩm vào giỏ hàng
- Đặt hàng và theo dõi đơn hàng
- Nhắn tin với người bán

### Người bán
- Quản lý sản phẩm (thêm, sửa, xóa)
- Quản lý đơn hàng
- Dashboard thống kê doanh thu
- Xác nhận và cập nhật trạng thái đơn hàng

## Công nghệ

- **Backend**: Node.js, Express, TypeScript
- **Frontend**: React, TypeScript
- **Database**: In-memory storage

## Cài đặt

```bash
npm install
```

## Chạy ứng dụng

### Development mode

```bash
npm run dev
```

Server sẽ chạy tại http://localhost:5000
Client sẽ chạy tại http://localhost:3000

### Production build

```bash
npm run build
npm start
```

## Cấu trúc dự án

```
src/
├── server/          # Backend API
│   ├── database/    # Database layer
│   ├── services/    # Business logic
│   ├── routes/      # API routes
│   ├── middleware/  # Express middleware
│   └── index.ts     # Server entry point
├── client/          # Frontend React app
│   ├── components/  # Reusable components
│   ├── pages/       # Page components
│   ├── contexts/    # React contexts
│   └── index.tsx    # Client entry point
└── shared/          # Shared types and constants
```

## API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me

### Products
- GET /api/products
- GET /api/products/:id
- POST /api/products (seller only)
- PUT /api/products/:id (seller only)
- DELETE /api/products/:id (seller only)

### Orders
- GET /api/orders
- GET /api/orders/:id
- POST /api/orders (buyer only)
- PATCH /api/orders/:id/status

### Messages
- GET /api/messages
- POST /api/messages
- GET /api/messages/conversation/:userId
