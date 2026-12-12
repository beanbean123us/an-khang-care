// Shared data store using localStorage so Admin & Storefront stay in sync
const DEFAULT_CATEGORIES = [
  { id: 'di-chuyen', name: 'Xe lăn & Hỗ trợ di chuyển', image: 'images/product-wheelchair.jpg' },
  { id: 'giuong-y-te', name: 'Giường y tế & Chăm sóc', image: 'images/product-bed.jpg' },
  { id: 'suc-khoe', name: 'Thiết bị theo dõi sức khỏe', image: 'images/product-monitor.jpg' },
  { id: 'phuc-hoi', name: 'Dụng cụ tập phục hồi', image: 'images/product-wheelchair.jpg' },
  { id: 'an-toan', name: 'An toàn phòng tắm & Sinh hoạt', image: 'images/product-bed.jpg' },
  { id: 'dinh-duong', name: 'Dinh dưỡng & Giấc ngủ ngon', image: 'images/hero-elderly.jpg' }
];

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: 'Xe lăn hợp kim nhôm siêu nhẹ AK-102',
    category: 'di-chuyen',
    categoryLabel: 'Hỗ trợ di chuyển',
    price: 3450000,
    oldPrice: 4100000,
    sold: 148,
    stock: 32,
    badge: 'Bán chạy',
    image: 'images/product-wheelchair.jpg',
    desc: 'Khung hợp kim nhôm cao cấp chỉ nặng 10.5kg, gấp gọn dễ dàng bỏ cốp ô tô, đệm ngồi thoáng khí.',
    specs: [
      'Trọng lượng xe: 10.5 kg — Tải trọng tối đa: 120 kg',
      'Phanh tay an toàn cho cả người ngồi và người đẩy',
      'Đệm lưới tổ ong 3D chống hầm bí khi ngồi lâu',
      'Bảo hành khung sườn chính hãng 24 tháng'
    ]
  },
  {
    id: 2,
    name: 'Giường y tế điện đa năng gỗ sồi AK-B05',
    category: 'giuong-y-te',
    categoryLabel: 'Giường chăm sóc',
    price: 12800000,
    oldPrice: 14500000,
    sold: 64,
    stock: 12,
    badge: 'Cao cấp',
    image: 'images/product-bed.jpg',
    desc: 'Thiết kế ấm cúng như giường ngủ gia đình với đầu giường gỗ sồi, điều khiển nâng lưng & chân bằng remote.',
    specs: [
      'Động cơ điện êm ái, điều chỉnh nâng đầu 0–80 độ',
      'Thanh chắn 2 bên bằng gỗ chắc chắn, có thể gập gọn',
      'Kèm nệm xơ dừa thoáng khí chống loét tỳ đè',
      'Lắp đặt tận nhà miễn phí & bảo hành 36 tháng'
    ]
  },
  {
    id: 3,
    name: 'Bộ máy đo huyết áp & SpO2 kỹ thuật số',
    category: 'suc-khoe',
    categoryLabel: 'Theo dõi sức khỏe',
    price: 1390000,
    oldPrice: 1750000,
    sold: 215,
    stock: 58,
    badge: 'Tiết kiệm 20%',
    image: 'images/product-monitor.jpg',
    desc: 'Màn hình LED cỡ lớn dễ đọc cho người cao tuổi, cảnh báo nhịp tim bất thường và lưu 90 kết quả đo.',
    specs: [
      'Công nghệ đo dao động kế chính xác cao',
      'Vòng bít êm ái phù hợp bắp tay 22–42 cm',
      'Kèm máy đo nồng độ oxy máu SpO2 kẹp ngón tay',
      'Bảo hành 1 đổi 1 trong 24 tháng'
    ]
  },
  {
    id: 4,
    name: 'Gậy chống 4 chân có đèn LED & còi báo',
    category: 'di-chuyen',
    categoryLabel: 'Hỗ trợ di chuyển',
    price: 490000,
    oldPrice: 620000,
    sold: 189,
    stock: 75,
    badge: 'Mới',
    image: 'images/product-wheelchair.jpg',
    desc: 'Đế 4 chân xoay 360 độ bám sàn chống trượt, tích hợp đèn pin chiếu sáng ban đêm và còi báo khẩn cấp.',
    specs: [
      'Điều chỉnh 10 nấc chiều cao từ 72–95 cm',
      'Tay cầm công thái học chống mỏi cổ tay',
      'Chất liệu hợp kim nhôm siêu bền, nhẹ chỉ 450g'
    ]
  },
  {
    id: 5,
    name: 'Nệm hơi chống loét tự động đảo khí',
    category: 'giuong-y-te',
    categoryLabel: 'Giường chăm sóc',
    price: 1650000,
    oldPrice: 1980000,
    sold: 92,
    stock: 24,
    badge: 'Khuyên dùng',
    image: 'images/product-bed.jpg',
    desc: 'Hệ thống bơm khí luân phiên 6 phút/chu kỳ giúp lưu thông máu, ngăn ngừa loét tỳ đè cho người nằm lâu.',
    specs: [
      'Chất liệu PVC y tế không mùi, chống thấm nước',
      'Máy bơm siêu êm (<30dB), tiết kiệm điện',
      'Tải trọng lên đến 135 kg'
    ]
  },
  {
    id: 6,
    name: 'Máy đo đường huyết không đau tại nhà',
    category: 'suc-khoe',
    categoryLabel: 'Theo dõi sức khỏe',
    price: 890000,
    oldPrice: 1100000,
    sold: 134,
    stock: 41,
    badge: 'Chính hãng',
    image: 'images/product-monitor.jpg',
    desc: 'Cho kết quả chỉ sau 5 giây với lượng máu siêu nhỏ 0.5µL, tặng kèm 50 que thử và kim lấy máu.',
    specs: [
      'Màn hình LCD chữ to, rõ nét',
      'Tự động mã hóa que thử, không cần cài đặt',
      'Lưu trữ 300 kết quả kèm ngày giờ'
    ]
  }
];

window.AKStore = {
  getCategories() {
    const raw = localStorage.getItem('ak_categories');
    return raw ? JSON.parse(raw) : DEFAULT_CATEGORIES;
  },
  saveCategories(cats) {
    localStorage.setItem('ak_categories', JSON.stringify(cats));
  },
  getProducts() {
    const raw = localStorage.getItem('ak_products');
    return raw ? JSON.parse(raw) : DEFAULT_PRODUCTS;
  },
  saveProducts(prods) {
    localStorage.setItem('ak_products', JSON.stringify(prods));
  },
  formatVND(num) {
    return Number(num).toLocaleString('vi-VN') + ' đ';
  }
};

// Security helpers (vuship-security / vu-security)
window.AKSecurity = {
  escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },
  async sha256(text) {
    const data = new TextEncoder().encode(text);
    const hash = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
  }
};
