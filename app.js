const CATEGORIES = window.AKStore ? window.AKStore.getCategories() : [];
const PRODUCTS = window.AKStore ? window.AKStore.getProducts() : [];

const INSIGHTS = [
  {
    date: '10 Tháng 12, 2026',
    title: '5 nguyên tắc phòng ngừa té ngã trong phòng tắm cho người cao tuổi',
    excerpt: 'Lắp đặt tay vịn, thảm chống trượt và ghế tắm chuyên dụng giúp giảm tới 80% nguy cơ tai nạn sinh hoạt.',
    image: 'images/hero-elderly.jpg'
  },
  {
    date: '04 Tháng 12, 2026',
    title: 'Cách chọn xe lăn phù hợp với thể trạng và không gian nhà ở',
    excerpt: 'So sánh xe lăn khung nhôm siêu nhẹ, xe lăn điện và xe lăn có bô vệ sinh để gia đình dễ dàng lựa chọn.',
    image: 'images/product-wheelchair.jpg'
  },
  {
    date: '28 Tháng 11, 2026',
    title: 'Theo dõi huyết áp tại nhà đúng cách để bảo vệ tim mạch',
    excerpt: 'Thời điểm đo chuẩn xác nhất trong ngày và cách ghi chép chỉ số giúp bác sĩ chẩn đoán hiệu quả.',
    image: 'images/product-monitor.jpg'
  }
];

let activeCategory = 'all';
let searchQuery = '';
let cart = [];

const formatVND = (num) => num.toLocaleString('vi-VN') + ' đ';

// Header scroll effect
window.addEventListener('scroll', () => {
  const header = document.getElementById('siteHeader');
  if (window.scrollY > 40) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
});

// Render Categories
function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  grid.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card" onclick="selectCategory('${cat.id}')">
      <img src="${cat.image}" alt="${cat.name}" />
      <div class="category-card-overlay"></div>
      <div class="category-card-content">
        <span class="eyebrow">AN KHANG CARE</span>
        <h3>${cat.name}</h3>
        <span class="category-discover">Khám phá &rarr;</span>
      </div>
    </div>
  `).join('');
}

// Render Filter Pills
function renderFilters() {
  const container = document.getElementById('filterPills');
  const filters = [{ id: 'all', name: 'Tất cả' }, ...CATEGORIES.slice(0, 3)];
  container.innerHTML = filters.map(f => `
    <button class="filter-pill ${activeCategory === f.id ? 'active' : ''}" onclick="setFilter('${f.id}')">
      ${f.name}
    </button>
  `).join('');
}

// Render Products
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const filtered = PRODUCTS.filter(p => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color: var(--text-muted); padding: 40px 0;">Không tìm thấy sản phẩm phù hợp.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <article class="product-card">
      <div class="product-thumb">
        <img src="${p.image}" alt="${p.name}" />
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      </div>
      <div class="product-body">
        <span class="product-cat">${p.categoryLabel}</span>
        <h3 class="product-title">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-price-row">
          <span class="product-price">${formatVND(p.price)}</span>
          ${p.oldPrice ? `<span class="product-old-price">${formatVND(p.oldPrice)}</span>` : ''}
        </div>
        <div class="product-actions">
          <button class="btn-detail" onclick="openDetail(${p.id})">Xem chi tiết</button>
          <button class="btn-add-cart" onclick="addToCart(${p.id})">Thêm vào giỏ</button>
        </div>
      </div>
    </article>
  `).join('');
}

// Render Insights
function renderInsights() {
  const grid = document.getElementById('insightsGrid');
  grid.innerHTML = INSIGHTS.map(item => `
    <article class="insight-card">
      <div class="insight-thumb">
        <img src="${item.image}" alt="${item.title}" />
      </div>
      <div class="insight-body">
        <span class="insight-date">${item.date}</span>
        <h3 class="insight-title">${item.title}</h3>
        <p class="insight-excerpt">${item.excerpt}</p>
        <a href="#contact" class="insight-link">Đọc tiếp &rarr;</a>
      </div>
    </article>
  `).join('');
}

window.selectCategory = (catId) => {
  activeCategory = ['di-chuyen', 'giuong-y-te', 'suc-khoe'].includes(catId) ? catId : 'all';
  renderFilters();
  renderProducts();
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
};

window.setFilter = (catId) => {
  activeCategory = catId;
  renderFilters();
  renderProducts();
};

document.getElementById('searchInput').addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

// Product Detail Modal
window.openDetail = (id) => {
  const p = PRODUCTS.find(item => item.id === id);
  if (!p) return;
  document.getElementById('detailContent').innerHTML = `
    <div class="detail-img">
      <img src="${p.image}" alt="${p.name}" />
    </div>
    <div class="detail-info">
      <span class="eyebrow eyebrow--muted">${p.categoryLabel}</span>
      <h2 class="section-title" style="font-size: 1.7rem; margin-bottom: 10px;">${p.name}</h2>
      <div class="product-price-row">
        <span class="product-price" style="font-size: 1.45rem;">${formatVND(p.price)}</span>
        ${p.oldPrice ? `<span class="product-old-price">${formatVND(p.oldPrice)}</span>` : ''}
      </div>
      <p style="font-size: 0.94rem; color: var(--text-muted);">${p.desc}</p>
      <ul class="detail-specs">
        ${p.specs.map(s => `<li>${s}</li>`).join('')}
      </ul>
      <button class="btn-gold" style="width: 100%; justify-content: center;" onclick="addToCart(${p.id}); closeDetail();">
        Thêm vào giỏ hàng &rarr;
      </button>
    </div>
  `;
  document.getElementById('detailModal').classList.add('open');
};

window.closeDetail = () => document.getElementById('detailModal').classList.remove('open');
document.getElementById('closeDetailModal').addEventListener('click', closeDetail);

// Cart Logic
window.addToCart = (id) => {
  const p = PRODUCTS.find(item => item.id === id);
  if (!p) return;
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ ...p, qty: 1 });
  updateCartUI();
  document.getElementById('cartDrawer').classList.add('open');
};

window.updateQty = (id, delta) => {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
  updateCartUI();
};

function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTotal').textContent = formatVND(total);

  const itemsEl = document.getElementById('cartItems');
  if (cart.length === 0) {
    itemsEl.innerHTML = `<p style="text-align:center; color: var(--text-muted); padding: 40px 0;">Giỏ hàng đang trống.</p>`;
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-info">
        <div style="font-weight: 600; font-size: 0.92rem; color: var(--teal-deep);">${item.name}</div>
        <div style="font-size: 0.85rem; color: var(--text-muted); margin-top: 2px;">${formatVND(item.price)}</div>
        <div class="cart-qty">
          <button onclick="updateQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="updateQty(${item.id}, 1)">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

document.getElementById('openCartBtn').addEventListener('click', () => {
  document.getElementById('cartDrawer').classList.add('open');
});
document.getElementById('closeCartBtn').addEventListener('click', () => {
  document.getElementById('cartDrawer').classList.remove('open');
});
document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) return alert('Vui lòng chọn sản phẩm trước khi đặt hàng.');
  alert('Cảm ơn bạn đã đặt hàng tại An Khang Care! Nhân viên sẽ liên hệ xác nhận trong 15 phút.');
  cart = [];
  updateCartUI();
  document.getElementById('cartDrawer').classList.remove('open');
});

// Consultation Modal
const openConsult = () => document.getElementById('consultModal').classList.add('open');
const closeConsult = () => document.getElementById('consultModal').classList.remove('open');
document.getElementById('openConsultBtn').addEventListener('click', openConsult);
document.getElementById('ctaConsultBtn').addEventListener('click', openConsult);
document.getElementById('dockConsultBtn').addEventListener('click', openConsult);
document.getElementById('closeConsultModal').addEventListener('click', closeConsult);
document.getElementById('consultForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Đã gửi yêu cầu tư vấn thành công! Chuyên viên sẽ gọi lại cho bạn sớm nhất.');
  e.target.reset();
  closeConsult();
});

// Init
renderCategories();
renderFilters();
renderProducts();
renderInsights();
updateCartUI();
