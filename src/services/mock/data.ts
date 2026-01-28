// Dữ liệu mô phỏng cho marketplace Vật Liệu Xây Dựng Pro

export type ProductCategory =
  | "Xi măng"
  | "Thép"
  | "Sơn"
  | "Gạch"
  | "Cát"
  | "Phụ trợ";

export type ProductStatus = "active" | "pending" | "rejected";

export interface Product {
  id: string;
  ten: string;
  danhMuc: ProductCategory;
  giaVND: number;
  donVi: string;
  packType: string;
  tonKho: number;
  nhaCungCapId: string;
  hinhAnh: string;
  moTaNgan: string;
  thongSo: string[];
  status: ProductStatus;
  createdAt: string;
}

export type HandlingUnitType = "Pallet" | "Bundle" | "Box";

export interface HandlingUnitProduct {
  productId: string;
  quantityPerUnit: number;
  unit: string;
  packLabel?: string;
}

export interface HandlingUnit {
  id: string;
  type: HandlingUnitType;
  trackingCode: string;
  products: HandlingUnitProduct[];
  supplierId: string;
  availableUnits: number;
  location: string;
  lastCountedAt: string;
}

export type UserRole = "admin" | "nha_cung_cap" | "nguoi_mua";

export interface User {
  id: string;
  hoTen: string;
  email: string;
  dienThoai: string;
  vaiTro: UserRole;
  congTy: string;
  diaChi: string;
  logo: string;
  trangThai: "dang_hoat_dong" | "tam_khoa";
  lanDangNhapGanNhat: string;
  permissions: string[];
}

export type RFQStatus = "nhap" | "gui_di" | "da_bao_gia" | "dong";

export interface RFQItem {
  sanPhamId: string;
  soLuong: number;
  donVi: string;
  ghiChu?: string;
}

export interface SupplierBid {
  nhaCungCapId: string;
  giaThau: number;
  ghiChu?: string;
  guiLuc: string;
}

export interface RFQ {
  id: string;
  nguoiTaoId: string;
  trangThai: RFQStatus;
  hanBaoGia: string;
  diaDiemGiao: string;
  nganSachTamTinh: number;
  ghiChuChung?: string;
  nhaCungCapMoi: string[];
  mucTieuTienDo: string;
  hangMuc: RFQItem[];
  baoGiaTuNhaCungCap?: SupplierBid[];
  taoLuc: string;
}

// Danh sách sản phẩm chủ lực theo từng danh mục
export const PRODUCTS: Product[] = [
  {
    id: "sp-xi-mang-ht-da-dung",
    ten: "Xi măng Hà Tiên Đa Dụng",
    danhMuc: "Xi măng",
    giaVND: 94000,
    donVi: "bao 50kg",
    packType: "Bao rời 50kg",
    tonKho: 1400,
    nhaCungCapId: "sup-ha-tien",
    hinhAnh: "https://cdn.vlxdpro.vn/xm-ha-tien-da-dung.jpg",
    moTaNgan: "Xi măng đa dụng phù hợp bê tông mác 200-300, ít tỏa nhiệt.",
    thongSo: [
      "Độ mịn Blaine 3800 cm2/g",
      "Hàm lượng C3S ≥ 52%",
      "Thời gian ninh kết tiêu chuẩn 175 phút",
    ],
    status: "active",
    createdAt: "2026-01-05T03:15:00.000Z",
  },
  {
    id: "sp-xi-mang-bim-son-pcb40",
    ten: "Xi măng Vicem Bỉm Sơn PCB40",
    danhMuc: "Xi măng",
    giaVND: 102000,
    donVi: "bao 50kg",
    packType: "Bao rời 50kg",
    tonKho: 900,
    nhaCungCapId: "sup-vicem",
    hinhAnh: "https://cdn.vlxdpro.vn/xm-bim-son-pcb40.jpg",
    moTaNgan: "Xi măng PCB40 chuyên dụng cho kết cấu chịu lực và công trình ven biển.",
    thongSo: [
      "Cường độ nén 28 ngày ≥ 42.5 MPa",
      "Tỷ lệ kiềm thấp chống nứt",
      "Độ bền sunfat cao",
    ],
    status: "pending",
    createdAt: "2026-01-10T09:45:00.000Z",
  },
  {
    id: "sp-thep-hoa-phat-cb400",
    ten: "Thép Hòa Phát CB400 V",
    danhMuc: "Thép",
    giaVND: 15500000,
    donVi: "tấn",
    packType: "Cuộn 1 tấn cán nóng",
    tonKho: 110,
    nhaCungCapId: "sup-hoa-phat",
    hinhAnh: "https://cdn.vlxdpro.vn/thep-hoa-phat-cb400.jpg",
    moTaNgan: "Thép cuộn cán nóng CB400 đạt chuẩn TCVN 1651-2:2018, chống uốn cao.",
    thongSo: [
      "Giới hạn chảy ≥ 390 MPa",
      "Độ giãn dài ≥ 16%",
      "Đường kính cuộn 10-32 mm",
    ],
    status: "active",
    createdAt: "2025-12-28T04:10:00.000Z",
  },
  {
    id: "sp-thep-pomina-cb500",
    ten: "Thép Pomina CB500 D",
    danhMuc: "Thép",
    giaVND: 16850000,
    donVi: "tấn",
    packType: "Bó 2 tấn (phi 25)",
    tonKho: 85,
    nhaCungCapId: "sup-pomina",
    hinhAnh: "https://cdn.vlxdpro.vn/thep-pomina-cb500.jpg",
    moTaNgan: "Thép cây CB500 phù hợp cọc khoan nhồi và dầm chịu moment lớn.",
    thongSo: [
      "Giới hạn chảy ≥ 500 MPa",
      "Modun đàn hồi 200 GPa",
      "Dung sai đường kính ±0.5 mm",
    ],
    status: "pending",
    createdAt: "2026-01-18T07:25:00.000Z",
  },
  {
    id: "sp-son-dulux-ngoai-that",
    ten: "Sơn ngoại thất Dulux Weathershield",
    danhMuc: "Sơn",
    giaVND: 1890000,
    donVi: "thùng 18L",
    packType: "Thùng kín 18L",
    tonKho: 260,
    nhaCungCapId: "sup-ikesen",
    hinhAnh: "https://cdn.vlxdpro.vn/son-dulux-weathershield.jpg",
    moTaNgan: "Sơn chống thấm, kháng kiềm tối đa và giảm nhiệt bề mặt 5°C.",
    thongSo: [
      "Độ phủ 10-12 m2/L",
      "Kháng tia UV gấp 3 lần",
      "Bảo hành màng sơn 8 năm",
    ],
    status: "active",
    createdAt: "2025-11-12T02:50:00.000Z",
  },
  {
    id: "sp-son-epoxy-kcc",
    ten: "Sơn Epoxy KCC ET5660",
    danhMuc: "Sơn",
    giaVND: 2480000,
    donVi: "bộ 18kg",
    packType: "Bộ 18kg (A+B)",
    tonKho: 120,
    nhaCungCapId: "sup-kcc",
    hinhAnh: "https://cdn.vlxdpro.vn/son-epoxy-kcc.jpg",
    moTaNgan: "Sơn epoxy hai thành phần cho nhà xưởng đạt chuẩn HACCP.",
    thongSo: [
      "Khả năng chịu mài mòn ASTM D4060 ≤ 80 mg",
      "Độ bóng 85 GU",
      "Thời gian khô bề mặt 2 giờ ở 25°C",
    ],
    status: "active",
    createdAt: "2025-10-30T08:05:00.000Z",
  },
  {
    id: "sp-gach-block-aac",
    ten: "Gạch block nhẹ AAC Mác 600",
    danhMuc: "Gạch",
    giaVND: 1220000,
    donVi: "m3",
    packType: "Pallet 1.2m3 (~500 viên)",
    tonKho: 65,
    nhaCungCapId: "sup-aac",
    hinhAnh: "https://cdn.vlxdpro.vn/gach-block-aac.jpg",
    moTaNgan: "Gạch khí chưng áp AAC cách âm 45 dB, giảm tải nền móng.",
    thongSo: [
      "Khối lượng thể tích 650 kg/m3",
      "Hệ số dẫn nhiệt 0.12 W/mK",
      "Cường độ nén ≥ 5 MPa",
    ],
    status: "pending",
    createdAt: "2026-01-22T06:40:00.000Z",
  },
  {
    id: "sp-cat-vang-song-tien",
    ten: "Cát vàng sông Tiền đã rửa",
    danhMuc: "Cát",
    giaVND: 365000,
    donVi: "m3",
    packType: "Xe 10m3 đã rửa",
    tonKho: 420,
    nhaCungCapId: "sup-cat-tien",
    hinhAnh: "https://cdn.vlxdpro.vn/cat-vang-song-tien.jpg",
    moTaNgan: "Cát vàng hạt 2.0-3.3 mm, độ sét < 1%, vượt chuẩn QCVN 16.",
    thongSo: [
      "Mô đun độ lớn 2.7",
      "Hàm lượng muối ≤ 0.01%",
      "Độ ẩm tự nhiên 4%",
    ],
    status: "active",
    createdAt: "2025-09-14T11:20:00.000Z",
  },
];

export const HANDLING_UNITS: HandlingUnit[] = [
  {
    id: "hu-pallet-xm-ht-40",
    type: "Pallet",
    trackingCode: "HU-HT-PLT-202601",
    supplierId: "sup-ha-tien",
    availableUnits: 24,
    location: "Kho Hiệp Phước • Dãy P2",
    lastCountedAt: "2026-01-26T09:00:00.000Z",
    products: [
      {
        productId: "sp-xi-mang-ht-da-dung",
        quantityPerUnit: 40,
        unit: "bao",
        packLabel: "1 pallet = 40 bao 50kg",
      },
    ],
  },
  {
    id: "hu-bundle-thep-hoa-phat-phi22",
    type: "Bundle",
    trackingCode: "HU-HP-BDL-202601",
    supplierId: "sup-hoa-phat",
    availableUnits: 12,
    location: "Kho Nhà Bè • Giá K4",
    lastCountedAt: "2026-01-24T15:20:00.000Z",
    products: [
      {
        productId: "sp-thep-hoa-phat-cb400",
        quantityPerUnit: 12,
        unit: "cay 12m",
        packLabel: "Bó thép phi 22 gồm 12 cây (≈1.1 tấn)",
      },
    ],
  },
  {
    id: "hu-box-epoxy-kcc-3",
    type: "Box",
    trackingCode: "HU-KCC-BOX-202601",
    supplierId: "sup-kcc",
    availableUnits: 48,
    location: "Kho Thủ Đức • Kệ Hóa Chất",
    lastCountedAt: "2026-01-25T07:45:00.000Z",
    products: [
      {
        productId: "sp-son-epoxy-kcc",
        quantityPerUnit: 3,
        unit: "bo",
        packLabel: "Thùng carton chứa 3 bộ 18kg",
      },
    ],
  },
  {
    id: "hu-pallet-gach-aac-500",
    type: "Pallet",
    trackingCode: "HU-AAC-PLT-202601",
    supplierId: "sup-aac",
    availableUnits: 18,
    location: "Kho Long Hậu • Bãi Gạch",
    lastCountedAt: "2026-01-23T10:10:00.000Z",
    products: [
      {
        productId: "sp-gach-block-aac",
        quantityPerUnit: 500,
        unit: "vien",
        packLabel: "Pallet quấn đai 500 viên block AAC",
      },
    ],
  },
];

// Danh sách người dùng mô phỏng cho hệ thống
export const USERS: User[] = [
  {
    id: "admin-quan-tri",
    hoTen: "Quản Trị Viên",
    email: "admin@vatlieu.pro",
    dienThoai: "+84 901 111 999",
    vaiTro: "admin",
    congTy: "Vật Liệu Xây Dựng Pro",
    diaChi: "Tầng 15, 180 Lý Chính Thắng, Quận 3, TP.HCM",
    logo: "https://cdn.vlxdpro.vn/logos/vlxdpro.svg",
    trangThai: "dang_hoat_dong",
    lanDangNhapGanNhat: "2026-01-25T08:42:00.000Z",
    permissions: ["Full access"],
  },
  {
    id: "supplier-thep-viet-nhat",
    hoTen: "Công ty Thép Việt Nhật",
    email: "nhacungcap@vatlieu.pro",
    dienThoai: "+84 909 668 888",
    vaiTro: "nha_cung_cap",
    congTy: "Thép Việt Nhật",
    diaChi: "KCN Phú Mỹ 1, Bà Rịa - Vũng Tàu",
    logo: "https://cdn.vlxdpro.vn/logos/thep-viet-nhat.png",
    trangThai: "dang_hoat_dong",
    lanDangNhapGanNhat: "2026-01-24T05:15:00.000Z",
    permissions: ["Manage own products", "View own orders"],
  },
  {
    id: "buyer-nguyen-van-thau",
    hoTen: "Nguyễn Văn Thầu",
    email: "nguoimua@vatlieu.pro",
    dienThoai: "+84 938 234 567",
    vaiTro: "nguoi_mua",
    congTy: "Công Ty Xây Dựng Thầu Việt",
    diaChi: "52 Nguyễn Cư Trinh, Quận 1, TP.HCM",
    logo: "https://cdn.vlxdpro.vn/logos/thau-viet.png",
    trangThai: "dang_hoat_dong",
    lanDangNhapGanNhat: "2026-01-23T11:00:00.000Z",
    permissions: ["Buy", "View history"],
  },
];

// Dữ liệu yêu cầu báo giá để mô phỏng quy trình mua hàng
export const RFQS: RFQ[] = [
  {
    id: "rfq-du-an-riverfront",
    nguoiTaoId: "buyer-le-hoang",
    trangThai: "gui_di",
    hanBaoGia: "2026-02-02T17:00:00.000Z",
    diaDiemGiao: "Kho trung chuyển Hiệp Phước, Nhà Bè",
    nganSachTamTinh: 580000000,
    ghiChuChung: "Ưu tiên nguồn cung có chứng nhận xanh Lotus.",
    nhaCungCapMoi: ["sup-ha-tien", "sup-hoa-phat"],
    mucTieuTienDo: "Giao đợt 1 trước ngày 10/02/2026",
    hangMuc: [
      {
        sanPhamId: "sp-xi-mang-ht-da-dung",
        soLuong: 900,
        donVi: "bao",
        ghiChu: "Yêu cầu chứng thư thí nghiệm từng lô giao.",
      },
      {
        sanPhamId: "sp-thep-hoa-phat-cb400",
        soLuong: 48,
        donVi: "tan",
      },
    ],
    baoGiaTuNhaCungCap: [
      {
        nhaCungCapId: "sup-ha-tien",
        giaThau: 565000000,
        ghiChu: "Báo giá gồm 2 đợt giao, đã bao gồm vận chuyển.",
        guiLuc: "2026-01-23T07:30:00.000Z",
      },
    ],
    taoLuc: "2026-01-20T04:45:00.000Z",
  },
  {
    id: "rfq-kcn-long-hall",
    nguoiTaoId: "buyer-tran-anh",
    trangThai: "da_bao_gia",
    hanBaoGia: "2026-01-28T09:00:00.000Z",
    diaDiemGiao: "KCN Long Hậu, Cần Giuộc, Long An",
    nganSachTamTinh: 320000000,
    ghiChuChung: "Cần kèm phương án giao ban đêm để tránh ùn tắc.",
    nhaCungCapMoi: ["sup-hoa-phat", "sup-pomina"],
    mucTieuTienDo: "Hoàn tất nghiệm thu vật tư ngày 05/02/2026",
    hangMuc: [
      {
        sanPhamId: "sp-thep-pomina-cb500",
        soLuong: 35,
        donVi: "tan",
        ghiChu: "Cần uốn mẫu phi 22 ngay tại hiện trường.",
      },
      {
        sanPhamId: "sp-son-epoxy-kcc",
        soLuong: 120,
        donVi: "bo",
      },
    ],
    baoGiaTuNhaCungCap: [
      {
        nhaCungCapId: "sup-hoa-phat",
        giaThau: 342500000,
        ghiChu: "Giá đã gồm vận chuyển Long Hậu, chưa gồm VAT.",
        guiLuc: "2026-01-19T03:50:00.000Z",
      },
      {
        nhaCungCapId: "sup-pomina",
        giaThau: 336800000,
        ghiChu: "Tặng thêm 2 tấn thép dự phòng.",
        guiLuc: "2026-01-20T08:20:00.000Z",
      },
    ],
    taoLuc: "2026-01-18T06:15:00.000Z",
  },
  {
    id: "rfq-nha-o-xanh-quan9",
    nguoiTaoId: "buyer-le-hoang",
    trangThai: "nhap",
    hanBaoGia: "2026-02-05T12:00:00.000Z",
    diaDiemGiao: "Kho vật tư Quận 9, TP.Thủ Đức",
    nganSachTamTinh: 210000000,
    ghiChuChung: "Cần phương án tài chính trả chậm 30 ngày.",
    nhaCungCapMoi: ["sup-ikesen"],
    mucTieuTienDo: "Bắn thử nghiệm màu trước 29/01/2026",
    hangMuc: [
      {
        sanPhamId: "sp-son-dulux-ngoai-that",
        soLuong: 85,
        donVi: "thung",
      },
      {
        sanPhamId: "sp-gach-block-aac",
        soLuong: 42,
        donVi: "m3",
      },
    ],
    baoGiaTuNhaCungCap: [],
    taoLuc: "2026-01-24T11:22:00.000Z",
  },
  {
    id: "rfq-khach-san-sontien",
    nguoiTaoId: "buyer-tran-anh",
    trangThai: "dong",
    hanBaoGia: "2025-12-30T10:00:00.000Z",
    diaDiemGiao: "Sơn Trà, Đà Nẵng",
    nganSachTamTinh: 150000000,
    ghiChuChung: "Đã chốt nhà cung cấp, chỉ lưu để đối chiếu.",
    nhaCungCapMoi: ["sup-kcc"],
    mucTieuTienDo: "Hoàn công chống thấm tầng hầm 15/01/2026",
    hangMuc: [
      {
        sanPhamId: "sp-son-epoxy-kcc",
        soLuong: 60,
        donVi: "bo",
      },
      {
        sanPhamId: "sp-cat-vang-song-tien",
        soLuong: 150,
        donVi: "m3",
      },
    ],
    baoGiaTuNhaCungCap: [
      {
        nhaCungCapId: "sup-kcc",
        giaThau: 149000000,
        ghiChu: "Đã thắng thầu, ký hợp đồng 60 ngày.",
        guiLuc: "2025-12-15T10:45:00.000Z",
      },
    ],
    taoLuc: "2025-12-12T02:33:00.000Z",
  },
];
