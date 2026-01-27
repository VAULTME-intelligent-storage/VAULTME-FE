import {
  PRODUCTS,
  RFQ,
  RFQS,
  RFQItem,
  RFQStatus,
  Product,
  ProductCategory,
  ProductStatus,
  SupplierBid,
  User,
  UserRole,
  USERS,
} from "./data";

export type { Product, ProductStatus } from "./data";

// API mô phỏng với độ trễ cố định để giả lập mạng thực tế
const NETWORK_DELAY_MS = 300;
const productStore: Product[] = [...PRODUCTS];
let rfqStore: RFQ[] = [...RFQS];
const orderStore: MockOrder[] = [];
const pendingRegistrations: PendingRegistration[] = [];
const MOCK_OTP_CODE = "123456";

const delay = (ms = NETWORK_DELAY_MS) => new Promise((resolve) => setTimeout(resolve, ms));
const deepClone = <T>(value: T): T => JSON.parse(JSON.stringify(value));

interface PendingRegistration {
  tempId: string;
  payload: RegisterPayload;
  createdAt: string;
}

export interface GetProductParams {
  danhMuc?: ProductCategory;
  tuKhoa?: string;
  nhaCungCapId?: string;
  status?: ProductStatus;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface RegisterPayload {
  congTy: string;
  hoTen: string;
  email: string;
  dienThoai: string;
  vaiTro?: UserRole;
  password: string;
}

export interface RegisterResponse {
  status: "pending_verification";
  tempId: string;
}

export interface CreateRFQInput {
  nguoiTaoId: string;
  diaDiemGiao: string;
  hanBaoGia: string;
  mucTieuTienDo: string;
  nganSachTamTinh: number;
  hangMuc: RFQItem[];
  ghiChuChung?: string;
  nhaCungCapMoi?: string[];
}

export interface OrderLine {
  sanPhamId: string;
  soLuong: number;
  donGia?: number;
}

export interface OrderPayload {
  nguoiMuaId: string;
  diaDiemGiao: string;
  hangMuc: OrderLine[];
  rfqId?: string;
  ghiChu?: string;
}

export interface SubmitRFQBidPayload {
  rfqId: string;
  nhaCungCapId: string;
  giaThau: number;
  ghiChu?: string;
}

export interface MockOrder extends OrderPayload {
  id: string;
  trangThai: "cho_xu_ly" | "da_xac_nhan" | "dang_giao" | "da_huy";
  tongGiaTri: number;
  taoLuc: string;
}

export interface CreateProductPayload {
  ten: string;
  danhMuc: ProductCategory;
  giaVND: number;
  donVi: string;
  tonKho: number;
  nhaCungCapId: string;
  hinhAnh?: string;
  moTaNgan?: string;
  thongSo?: string[];
}

// Lọc sản phẩm dựa trên danh mục, nhà cung cấp hoặc từ khóa tiếng Việt
export const getProducts = async (params?: GetProductParams): Promise<Product[]> => {
  await delay();
  const { danhMuc, tuKhoa, nhaCungCapId, status } = params || {};

  const filtered = productStore.filter((product) => {
    const matchCategory = danhMuc ? product.danhMuc === danhMuc : true;
    const matchSupplier = nhaCungCapId ? product.nhaCungCapId === nhaCungCapId : true;
    const matchStatus = status ? product.status === status : true;
    const matchKeyword = tuKhoa
      ? product.ten.toLowerCase().includes(tuKhoa.toLowerCase()) ||
        product.moTaNgan.toLowerCase().includes(tuKhoa.toLowerCase())
      : true;
    return matchCategory && matchSupplier && matchKeyword && matchStatus;
  });

  return deepClone(filtered);
};

// Lấy chi tiết sản phẩm riêng lẻ để hiển thị modal hay trang chi tiết
export const getProductById = async (productId: string): Promise<Product | undefined> => {
  await delay();
  const found = productStore.find((product) => product.id === productId);
  return found ? deepClone(found) : undefined;
};

export const getSupplierProducts = async (supplierId: string): Promise<Product[]> => {
  await delay();
  const filtered = productStore.filter((product) => product.nhaCungCapId === supplierId);
  return deepClone(filtered);
};

export const addProduct = async (payload: CreateProductPayload): Promise<Product> => {
  await delay();
  const newProduct: Product = {
    id: `sp-mo-phong-${Date.now()}`,
    ten: payload.ten,
    danhMuc: payload.danhMuc,
    giaVND: payload.giaVND,
    donVi: payload.donVi,
    tonKho: payload.tonKho,
    nhaCungCapId: payload.nhaCungCapId,
    hinhAnh: payload.hinhAnh || "https://cdn.vlxdpro.vn/placeholder-product.jpg",
    moTaNgan: payload.moTaNgan || "Sản phẩm do nhà cung cấp cập nhật thủ công.",
    thongSo: payload.thongSo?.length ? payload.thongSo : ["Đang cập nhật"],
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  productStore.unshift(newProduct);
  return deepClone(newProduct);
};

export const deleteProduct = async (productId: string): Promise<void> => {
  await delay();
  const index = productStore.findIndex((product) => product.id === productId);
  if (index >= 0) {
    productStore.splice(index, 1);
  }
};

export const approveProduct = async (productId: string): Promise<Product | undefined> => {
  await delay();
  const target = productStore.find((product) => product.id === productId);
  if (!target) {
    return undefined;
  }
  target.status = "active";
  return deepClone(target);
};

export const rejectProduct = async (productId: string): Promise<Product | undefined> => {
  await delay();
  const target = productStore.find((product) => product.id === productId);
  if (!target) {
    return undefined;
  }
  target.status = "rejected";
  return deepClone(target);
};

// Truy vấn người dùng theo vai trò nhằm cấu hình phân quyền client
export const getUsers = async (role?: UserRole): Promise<User[]> => {
  await delay();
  const filtered = role ? USERS.filter((user) => user.vaiTro === role) : USERS;
  return deepClone(filtered);
};

// Đăng nhập giả lập dựa trên email duy nhất, trả về token tượng trưng
export const login = async ({ email, password }: LoginPayload): Promise<LoginResponse> => {
  await delay(500);
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedPassword = password.trim();
  const user = USERS.find((item) => item.email.toLowerCase() === normalizedEmail);

  if (!user) {
    throw new Error("Tài khoản không tồn tại trong hệ thống mô phỏng.");
  }

  if (normalizedPassword !== "123456") {
    throw new Error("Mật khẩu mô phỏng phải là 123456.");
  }

  return {
    token: `token-gia-dinh-${user.id}-${Date.now()}`,
    user: deepClone(user),
  };
};

export const register = async (payload: RegisterPayload): Promise<RegisterResponse> => {
  await delay();
  const normalizedEmail = payload.email.trim().toLowerCase();
  const duplicateUser = USERS.find((item) => item.email.toLowerCase() === normalizedEmail);
  const normalizedPassword = payload.password.trim();

  if (duplicateUser) {
    throw new Error("Email này đã có tài khoản hoạt động trong hệ thống mô phỏng.");
  }

  if (normalizedPassword.length < 6) {
    throw new Error("Mật khẩu phải từ 6 ký tự.");
  }

  const tempId = `tmp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const sanitizedPayload: RegisterPayload = {
    congTy: payload.congTy.trim(),
    hoTen: payload.hoTen.trim(),
    email: normalizedEmail,
    dienThoai: payload.dienThoai.trim(),
    vaiTro: payload.vaiTro || "nguoi_mua",
    password: normalizedPassword,
  };

  const existingPendingIndex = pendingRegistrations.findIndex(
    (item) => item.payload.email === normalizedEmail
  );
  if (existingPendingIndex >= 0) {
    pendingRegistrations.splice(existingPendingIndex, 1);
  }

  pendingRegistrations.push({
    tempId,
    payload: sanitizedPayload,
    createdAt: new Date().toISOString(),
  });

  if (typeof console !== "undefined") {
    const logMessage = `EMAIL SENT TO ${sanitizedPayload.email}: Your code is ${MOCK_OTP_CODE}`;
    const passwordLog = `[MOCK] PASSWORD CAPTURED FOR ${sanitizedPayload.email}: ${sanitizedPayload.password}`;
    console.info ? console.info(logMessage) : console.log(logMessage);
    console.info ? console.info(passwordLog) : console.log(passwordLog);
  }

  return {
    status: "pending_verification",
    tempId,
  };
};

export const verifyOtp = async (tempId: string, otpCode: string): Promise<LoginResponse> => {
  await delay();
  if (otpCode.trim() !== MOCK_OTP_CODE) {
    throw new Error("Mã xác nhận không đúng");
  }

  const pendingIndex = pendingRegistrations.findIndex((item) => item.tempId === tempId);
  if (pendingIndex < 0) {
    throw new Error("Phiên xác thực đã hết hạn hoặc không tồn tại.");
  }

  const pendingEntry = pendingRegistrations[pendingIndex];
  pendingRegistrations.splice(pendingIndex, 1);

  const baseRole = pendingEntry.payload.vaiTro || "nguoi_mua";
  const newUser: User = {
    id: `user-mo-phong-${Date.now()}`,
    hoTen: pendingEntry.payload.hoTen || "Người dùng mới",
    email: pendingEntry.payload.email,
    dienThoai: pendingEntry.payload.dienThoai || "",
    vaiTro: baseRole,
    congTy: pendingEntry.payload.congTy || "Doanh nghiệp mới",
    diaChi: "Đang cập nhật",
    logo: "https://cdn.vlxdpro.vn/logos/default-avatar.svg",
    trangThai: "dang_hoat_dong",
    lanDangNhapGanNhat: new Date().toISOString(),
    permissions:
      baseRole === "nha_cung_cap"
        ? ["Manage own products", "View own orders"]
        : baseRole === "admin"
        ? ["Full access"]
        : ["Buy", "View history"],
  };

  USERS.push(newUser);

  return {
    token: `token-gia-dinh-${newUser.id}-${Date.now()}`,
    user: deepClone(newUser),
  };
};

export interface GetRFQParams {
  trangThai?: RFQStatus;
  nguoiTaoId?: string;
}

// Lấy danh sách RFQ để nuôi bảng trạng thái mua hàng
export const getRFQs = async (params?: GetRFQParams): Promise<RFQ[]> => {
  await delay();
  const { trangThai, nguoiTaoId } = params || {};
  const filtered = rfqStore.filter((rfq) => {
    const matchStatus = trangThai ? rfq.trangThai === trangThai : true;
    const matchCreator = nguoiTaoId ? rfq.nguoiTaoId === nguoiTaoId : true;
    return matchStatus && matchCreator;
  });
  return deepClone(filtered);
};

// Tạo mới RFQ và lưu tạm ở bộ nhớ giả lập
export const createRFQ = async (payload: CreateRFQInput): Promise<RFQ> => {
  await delay();
  const newRFQ: RFQ = {
    id: `rfq-tam-${Date.now()}`,
    trangThai: "nhap",
    nhaCungCapMoi: payload.nhaCungCapMoi || [],
    ghiChuChung: payload.ghiChuChung,
    hanBaoGia: payload.hanBaoGia,
    diaDiemGiao: payload.diaDiemGiao,
    mucTieuTienDo: payload.mucTieuTienDo,
    nganSachTamTinh: payload.nganSachTamTinh,
    hangMuc: payload.hangMuc,
    nguoiTaoId: payload.nguoiTaoId,
    baoGiaTuNhaCungCap: [],
    taoLuc: new Date().toISOString(),
  };

  rfqStore = [newRFQ, ...rfqStore];
  return deepClone(newRFQ);
};

export const submitRFQBid = async (payload: SubmitRFQBidPayload): Promise<RFQ | undefined> => {
  await delay();
  const target = rfqStore.find((rfq) => rfq.id === payload.rfqId);
  if (!target) {
    return undefined;
  }

  const bid: SupplierBid = {
    nhaCungCapId: payload.nhaCungCapId,
    giaThau: payload.giaThau,
    ghiChu: payload.ghiChu,
    guiLuc: new Date().toISOString(),
  };

  const bids = target.baoGiaTuNhaCungCap ? [...target.baoGiaTuNhaCungCap] : [];
  const filtered = bids.filter((item) => item.nhaCungCapId !== payload.nhaCungCapId);
  target.baoGiaTuNhaCungCap = [bid, ...filtered];

  if (target.trangThai !== "dong") {
    target.trangThai = "da_bao_gia";
  }

  return deepClone(target);
};

const tinhGiaTriDonHang = (lines: OrderLine[]): number => {
  return lines.reduce((sum, line) => {
    const product = productStore.find((item) => item.id === line.sanPhamId);
    const unitPrice = line.donGia ?? product?.giaVND ?? 0;
    return sum + unitPrice * line.soLuong;
  }, 0);
};

// Đơn hàng mô phỏng giúp frontend kiểm thử màn quản lý mua hàng
export const createOrder = async (payload: OrderPayload): Promise<MockOrder> => {
  await delay();
  const tongGiaTri = tinhGiaTriDonHang(payload.hangMuc);

  if (!tongGiaTri) {
    throw new Error("Không thể tạo đơn hàng khi thiếu đơn giá hợp lệ.");
  }

  const newOrder: MockOrder = {
    ...payload,
    id: `order-mo-phong-${Date.now()}`,
    trangThai: "cho_xu_ly",
    tongGiaTri,
    taoLuc: new Date().toISOString(),
  };

  orderStore.unshift(newOrder);
  return deepClone(newOrder);
};

// Trả về bộ nhớ đơn hàng để vẽ biểu đồ hiệu suất mua hàng
export const getOrders = async (): Promise<MockOrder[]> => {
  await delay();
  return deepClone(orderStore);
};

export const updateOrderStatus = async (
  orderId: string,
  nextStatus: MockOrder["trangThai"]
): Promise<MockOrder | undefined> => {
  await delay();
  const target = orderStore.find((order) => order.id === orderId);
  if (!target) {
    return undefined;
  }
  target.trangThai = nextStatus;
  return deepClone(target);
};
