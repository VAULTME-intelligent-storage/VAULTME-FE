# 🔑 Tài khoản Test - Hệ thống Vật Liệu Xây Dựng

## Thông tin đăng nhập

Tất cả tài khoản đều sử dụng mật khẩu: **123456**

---

### 1. 🛡️ Admin (Quản trị viên)
- **Email:** `admin@example.com`
- **Mật khẩu:** `123456`
- **Quyền hạn:**
  - Xem thống kê tổng quan hệ thống
  - Quản lý tất cả người dùng (xem, xóa)
  - Quản lý tất cả sản phẩm (xem, xóa)
  - Xem tất cả đơn hàng
- **Truy cập:** http://localhost:3000/admin

---

### 2. 👔 Staff (Nhân viên)
- **Email:** `staff@example.com`
- **Mật khẩu:** `123456`
- **Quyền hạn:**
  - Quản lý sản phẩm (xem, thêm, xóa)
  - Quản lý đơn hàng (xác nhận, vận chuyển, hoàn thành)
  - Cập nhật trạng thái đơn hàng
- **Truy cập:** http://localhost:3000/staff

---

### 3. 👤 User (Người mua)
- **Email:** `user@example.com`
- **Mật khẩu:** `123456`
- **Quyền hạn:**
  - Xem sản phẩm
  - Thêm vào giỏ hàng
  - Đặt hàng
  - Xem đơn hàng của mình
  - Nhắn tin
- **Truy cập:** http://localhost:3000

---

## 🚀 Hướng dẫn sử dụng

1. **Khởi động server:**
   ```bash
   npm run dev
   ```

2. **Truy cập ứng dụng:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

3. **Đăng nhập:**
   - Vào trang login: http://localhost:3000/login
   - Nhập email và mật khẩu tương ứng với role muốn test

4. **Đăng ký tài khoản mới:**
   - Vào trang register: http://localhost:3000/register
   - Chọn role phù hợp trong dropdown

---

## 📋 Phân quyền theo Role

| Chức năng | User | Staff | Admin |
|-----------|------|-------|-------|
| Xem sản phẩm | ✅ | ✅ | ✅ |
| Mua hàng | ✅ | ❌ | ❌ |
| Giỏ hàng | ✅ | ❌ | ❌ |
| Xem đơn hàng | ✅ (của mình) | ✅ (tất cả) | ✅ (tất cả) |
| Nhắn tin | ✅ | ✅ | ✅ |
| Thêm sản phẩm | ❌ | ✅ | ❌ |
| Xóa sản phẩm | ❌ | ✅ | ✅ |
| Quản lý đơn hàng | ❌ | ✅ | ✅ |
| Quản lý user | ❌ | ❌ | ✅ |
| Xem thống kê | ❌ | ❌ | ✅ |

---

## 💡 Lưu ý

- File này chỉ dùng cho môi trường development/test
- Trong production, không nên lưu thông tin đăng nhập dạng plaintext
- Tài khoản mẫu được tạo tự động khi server khởi động (xem `src/server/database/db.ts`)
