// --- INITIAL DATA MATCHING REPORT SCREENSHOTS ---
const defaultProducts = [
  {
    id: 'sp1',
    name: 'Cần Câu Lure Carbon X5 2m1',
    adminName: 'Cần Câu Lure Carbon X5 2m1 (M-MH)',
    price: 1150000,
    category: 'CAN_CAU',
    bg: 'bg-[#e0f2fe]',
    type: 'rod',
    sizes: ['2m1 - Độ cứng M', '2m1 - Độ cứng MH', '2m4 - Độ cứng MH'],
    desc: 'Phôi Carbon X5 xoắn chéo 2 lớp siêu nhẹ, khoen Fuji chống xoắn dây, tải mồi 7-28g, tải cá 6-10kg.'
  },
  {
    id: 'sp2',
    name: 'Máy Câu Đứng Daiwa Legalis 3000',
    adminName: 'Máy Câu Đứng Daiwa Legalis LT 3000',
    price: 1480000,
    category: 'MAY_CAU',
    bg: 'bg-[#fef3c7]',
    type: 'reel',
    sizes: ['Size 2000', 'Size 3000', 'Size 4000'],
    desc: 'Công nghệ Light & Tough (LT) giảm trọng lượng, vòng tua 5.3:1, lực hãm Max Drag 10kg mượt mà.'
  },
  {
    id: 'sp3',
    name: 'Cần Câu Đài Shimano 4m5 5H',
    adminName: 'Cần Câu Đài Shimano 4m5 Đọt 5H Tải 6kg',
    price: 1890000,
    category: 'CAN_CAU',
    bg: 'bg-[#dcfce7]',
    type: 'rod',
    sizes: ['3m6 - 5H', '4m5 - 5H', '5m4 - 5H'],
    desc: 'Cần câu đài chuyên săn chép, trắm; phân bổ lực 28i chuẩn xác, ngọn xoay 360 độ chống xoắn.'
  },
  {
    id: 'sp4',
    name: 'Máy Câu Ngang Shimano SLX 150',
    adminName: 'Máy Câu Ngang Shimano SLX XT 150',
    price: 2350000,
    category: 'MAY_CAU',
    bg: 'bg-[#e0e7ff]',
    type: 'reel',
    sizes: ['Tay trái (151)', 'Tay phải (150)'],
    desc: 'Thân máy Hagane nhôm nguyên khối bền bỉ, hệ thống phanh từ VBS ném mồi chuẩn xác, chống rối.'
  },
  {
    id: 'sp5',
    name: 'Combo Mồi Lure 10 Con + Cước PE',
    adminName: 'Combo Mồi Lure 10 Con + Cước PE',
    price: 680000,
    category: 'MOI_PHU_KIEN',
    bg: 'bg-[#ffedd5]',
    type: 'lure',
    sizes: ['Bộ 10 mồi + PE 1.5', 'Bộ 10 mồi + PE 2.0'],
    desc: 'Trọn bộ 10 mồi giả Minnow, Vib, Nhái hơi action nhạy cá lóc/chẽm kèm cuộn dây dù PE X8 100m.'
  }
];

const defaultOrders = [
  {
    id: 'DH001',
    email: 'minhcanthu05@gmail.com',
    customerName: 'Nguyễn Mạnh Minh',
    phone: '0912345678',
    address: 'Hải Phòng',
    date: '05/12/2026',
    itemsText: 'Cần Câu Lure Carbon 2m1 (M) x1; Máy Câu Đứng 3000 x1',
    total: 2630000,
    status: 'Đang chờ xác nhận'
  },
  {
    id: 'DH002',
    email: 'tranvanhai@gmail.com',
    customerName: 'Trần Văn Hải',
    phone: '0987654321',
    address: 'Quảng Ninh',
    date: '04/12/2026',
    itemsText: 'Cần Câu Đài Shimano 4m5 (5H) x2',
    total: 3780000,
    status: 'Đã xác nhận'
  },
  {
    id: 'DH003',
    email: 'leminhduc.hn@gmail.com',
    customerName: 'Lê Minh Đức',
    phone: '0904112233',
    address: 'Hà Nội',
    date: '03/12/2026',
    itemsText: 'Máy Câu Ngang Shimano SLX 150 x1; Mồi Lure x2',
    total: 3710000,
    status: 'Đã xác nhận'
  },
  {
    id: 'DH004',
    email: 'phamquangvinh@gmail.com',
    customerName: 'Phạm Quang Vinh',
    phone: '0936889900',
    address: 'Hải Phòng',
    date: '02/12/2026',
    itemsText: 'Combo Cần Máy Câu Lục 4m2 + Dây Trục x1',
    total: 8330000,
    status: 'Đã xác nhận'
  }
];

const defaultUsers = [
  { username: 'manhminh_admin', email: 'nguyenmanhminh.cntt@gmail.com', password: '123', role: 'Admin' },
  { username: 'canthu_haiphong', email: 'minhcanthu05@gmail.com', password: '123', role: 'Khách hàng' },
  { username: 'tranvanhai', email: 'tranvanhai@gmail.com', password: '123', role: 'Khách hàng' },
  { username: 'leminhduc', email: 'leminhduc.hn@gmail.com', password: '123', role: 'Khách hàng' }
];

// --- STATE ---
let products = JSON.parse(localStorage.getItem('ctv_products')) || defaultProducts;
let orders = JSON.parse(localStorage.getItem('ctv_orders')) || defaultOrders;
let users = JSON.parse(localStorage.getItem('ctv_users')) || defaultUsers;
let cart = JSON.parse(localStorage.getItem('ctv_cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('ctv_currentUser')) || null;
let activeCategory = 'ALL';

function saveState() {
  localStorage.setItem('ctv_products', JSON.stringify(products));
  localStorage.setItem('ctv_orders', JSON.stringify(orders));
  localStorage.setItem('ctv_users', JSON.stringify(users));
  localStorage.setItem('ctv_cart', JSON.stringify(cart));
  localStorage.setItem('ctv_currentUser', JSON.stringify(currentUser));
}

function formatVND(num) {
  return Number(num).toLocaleString('vi-VN') + 'đ';
}

function getIllustrationSVG(type, small = false) {
  const cls = small ? 'w-10 h-10' : 'w-28 h-28';
  if (type === 'rod') {
    return `<svg class="${cls}" viewBox="0 0 120 120" fill="none">
      <line x1="22" y1="98" x2="98" y2="22" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
      <line x1="18" y1="102" x2="36" y2="84" stroke="#334155" stroke-width="9" stroke-linecap="round"/>
      <circle cx="42" cy="78" r="8" fill="#64748b" stroke="#1e293b" stroke-width="2.5"/>
      <line x1="98" y1="22" x2="98" y2="54" stroke="#475569" stroke-width="1.5"/>
      <circle cx="98" cy="58" r="6" fill="#f97316"/>
    </svg>`;
  }
  if (type === 'reel') {
    return `<svg class="${cls}" viewBox="0 0 120 120" fill="none">
      <rect x="44" y="36" width="32" height="10" rx="2" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
      <rect x="36" y="46" width="48" height="26" rx="4" fill="#0284c7" stroke="#1e293b" stroke-width="2.5"/>
      <path d="M30 58 C 30 82, 90 82, 90 58" stroke="#bae6fd" stroke-width="2.5" fill="none"/>
      <line x1="84" y1="60" x2="98" y2="76" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      <circle cx="99" cy="77" r="4" fill="#f97316"/>
    </svg>`;
  }
  return `<svg class="${cls}" viewBox="0 0 120 120" fill="none">
    <path d="M32 60 C 46 38, 78 38, 92 60 C 78 82, 46 82, 32 60 Z" fill="#f97316" stroke="#1e293b" stroke-width="2.5"/>
    <polygon points="32,60 18,46 18,74" fill="#0284c7" stroke="#1e293b" stroke-width="2"/>
    <circle cx="78" cy="55" r="3.5" fill="white"/><circle cx="79" cy="55" r="1.8" fill="#0f172a"/>
    <path d="M74 72 L86 90 L76 92" stroke="#38bdf8" stroke-width="3" fill="#e0f2fe"/>
  </svg>`;
}

// --- RENDER PRODUCTS ---
function setCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll('.nav-btn').forEach(btn => {
    if (btn.dataset.cat === cat) {
      btn.classList.add('bg-[#0d82c4]');
      btn.classList.remove('hover:bg-[#0d82c4]/70');
    } else {
      btn.classList.remove('bg-[#0d82c4]');
      btn.classList.add('hover:bg-[#0d82c4]/70');
    }
  });
  const titles = {
    ALL: 'Dụng cụ câu cá nổi bật',
    CAN_CAU: 'Danh mục Cần câu chính hãng',
    MAY_CAU: 'Danh mục Máy câu đứng & ngang',
    MOI_PHU_KIEN: 'Mồi giả Lure & Phụ kiện đồ câu'
  };
  document.getElementById('sectionTitle').textContent = titles[cat] || titles.ALL;
  renderProducts();
}

function renderProducts() {
  const keyword = document.getElementById('searchInput').value.trim().toLowerCase();
  const grid = document.getElementById('productGrid');
  const filtered = products.filter(p => {
    const matchCat = activeCategory === 'ALL' || p.category === activeCategory;
    const matchKey = p.name.toLowerCase().includes(keyword) || (p.desc && p.desc.toLowerCase().includes(keyword));
    return matchCat && matchKey;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full text-center py-12 bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">
      Không tìm thấy sản phẩm đồ câu phù hợp với từ khóa "<b>${keyword}</b>".
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-xs hover:shadow-md transition flex flex-col justify-between group">
      <div>
        <div class="${p.bg || 'bg-sky-100'} rounded-xl h-44 relative flex items-center justify-center mb-3.5 overflow-hidden">
          <span class="absolute top-2.5 right-2.5 bg-[#0a7ab8] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-md shadow-xs">
            Chính hãng
          </span>
          <div class="group-hover:scale-105 transition duration-300">
            ${getIllustrationSVG(p.type)}
          </div>
        </div>
        <h3 class="font-bold text-slate-900 text-sm leading-snug line-clamp-2 min-h-[2.5rem]">${p.name}</h3>
      </div>
      <div class="flex items-center justify-between pt-3 mt-2 border-t border-slate-100">
        <span class="font-extrabold text-[#0a6699] text-sm sm:text-base">${formatVND(p.price)}</span>
        <button onclick="openProductDetail('${p.id}')" class="bg-[#1e293b] hover:bg-[#0a6699] text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition">
          Xem chi tiết
        </button>
      </div>
    </div>
  `).join('');
}

// --- PRODUCT DETAIL MODAL ---
function openProductDetail(id) {
  const p = products.find(item => item.id === id);
  if (!p) return;
  const sizeOptions = (p.sizes || ['Tiêu chuẩn']).map((s, idx) => `
    <label class="cursor-pointer">
      <input type="radio" name="selectedSize" value="${s}" ${idx === 0 ? 'checked' : ''} class="peer hidden" />
      <span class="inline-block px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg peer-checked:border-[#0a6699] peer-checked:bg-sky-50 peer-checked:text-[#0a6699] transition">
        ${s}
      </span>
    </label>
  `).join('');

  document.getElementById('productModalContent').innerHTML = `
    <div class="${p.bg || 'bg-sky-100'} rounded-xl h-48 flex items-center justify-center mb-4">
      ${getIllustrationSVG(p.type)}
    </div>
    <span class="inline-block bg-sky-100 text-[#0a6699] text-[11px] font-bold px-2.5 py-0.5 rounded mb-1">Chính hãng 100%</span>
    <h3 class="text-lg font-extrabold text-slate-900">${p.name}</h3>
    <div class="text-xl font-extrabold text-[#0a6699] my-2">${formatVND(p.price)}</div>
    <p class="text-xs text-slate-600 leading-relaxed mb-4">${p.desc || 'Dụng cụ câu cá chất lượng cao dành cho cần thủ chuyên nghiệp.'}</p>
    <div class="mb-4">
      <div class="text-xs font-bold text-slate-700 mb-2">Chọn phân loại / Kích cỡ:</div>
      <div class="flex flex-wrap gap-2">${sizeOptions}</div>
    </div>
    <div class="flex items-center gap-3 mb-5">
      <span class="text-xs font-bold text-slate-700">Số lượng:</span>
      <input id="detailQty" type="number" value="1" min="1" max="50" class="w-20 px-3 py-1.5 text-sm font-bold border border-slate-300 rounded-lg text-center" />
    </div>
    <button onclick="addToCart('${p.id}')" class="w-full py-3 bg-[#0a84c6] hover:bg-[#086da3] text-white font-bold text-sm rounded-xl shadow transition">
      + THÊM VÀO GIỎ HÀNG
    </button>
  `;
  openModal('productModal');
}

// --- CART LOGIC ---
function addToCart(id) {
  const p = products.find(item => item.id === id);
  const sizeEl = document.querySelector('input[name="selectedSize"]:checked');
  const size = sizeEl ? sizeEl.value : (p.sizes?.[0] || 'Tiêu chuẩn');
  const qty = Math.max(1, parseInt(document.getElementById('detailQty')?.value || '1', 10));

  const existing = cart.find(c => c.productId === id && c.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ productId: id, name: p.name, size, price: p.price, qty });
  }
  saveState();
  updateCartBadge();
  closeModal('productModal');
  openCartModal();
}

function updateCartBadge() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartBadge').textContent = totalQty;
}

function openCartModal() {
  const list = document.getElementById('cartItemsList');
  if (cart.length === 0) {
    list.innerHTML = `<div class="text-center py-10 text-sm text-slate-400">Giỏ hàng đồ câu của bạn đang trống.</div>`;
    document.getElementById('cartTotalText').textContent = '0đ';
  } else {
    let total = 0;
    list.innerHTML = cart.map((item, idx) => {
      total += item.price * item.qty;
      return `
        <div class="border border-slate-200 rounded-xl p-3.5 flex items-center justify-between gap-3">
          <div>
            <div class="font-bold text-sm text-slate-900">${item.name}</div>
            <div class="text-xs text-slate-500 mt-0.5">Phân loại: ${item.size} | ${formatVND(item.price)}</div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button onclick="changeCartQty(${idx}, -1)" class="w-7 h-7 rounded-md bg-slate-100 hover:bg-slate-200 font-bold text-slate-700">-</button>
            <span class="text-xs font-extrabold w-5 text-center">${item.qty}</span>
            <button onclick="changeCartQty(${idx}, 1)" class="w-7 h-7 rounded-md bg-slate-100 hover:bg-slate-200 font-bold text-slate-700">+</button>
            <button onclick="removeCartItem(${idx})" class="ml-1 text-red-500 hover:text-red-700 p-1" title="Xóa">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path d="M3 6h18M8 6V4h8v2m-9 0l1 14h8l1-14" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      `;
    }).join('');
    document.getElementById('cartTotalText').textContent = formatVND(total);
  }
  openModal('cartModal');
}

function changeCartQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveState();
  updateCartBadge();
  openCartModal();
}

function removeCartItem(idx) {
  cart.splice(idx, 1);
  saveState();
  updateCartBadge();
  openCartModal();
}

// --- CHECKOUT ---
function proceedToCheckout() {
  if (cart.length === 0) {
    alert('Giỏ hàng đang trống. Vui lòng chọn sản phẩm đồ câu trước khi thanh toán!');
    return;
  }
  if (!currentUser) {
    closeModal('cartModal');
    alert('Vui lòng đăng nhập tài khoản để tiến hành đặt hàng!');
    openAuthModal('login');
    return;
  }
  closeModal('cartModal');
  document.getElementById('orderName').value = currentUser.username === 'manhminh_admin' ? 'Nguyễn Mạnh Minh' : currentUser.username;
  document.getElementById('orderEmail').value = currentUser.email;
  document.getElementById('orderPhone').value = '0912345678';
  document.getElementById('orderAddress').value = 'Hải Phòng';

  let total = 0;
  document.getElementById('checkoutSummaryItems').innerHTML = cart.map(item => {
    const sub = item.price * item.qty;
    total += sub;
    return `<div>- ${item.name} (${item.size}) x${item.qty}: <b>${formatVND(sub)}</b></div>`;
  }).join('');
  document.getElementById('checkoutTotalText').textContent = formatVND(total);
  openModal('checkoutModal');
}

function toggleQR(show) {
  document.getElementById('qrPaymentBox').classList.toggle('hidden', !show);
}

function submitOrder(e) {
  e.preventDefault();
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const itemsText = cart.map(i => `${i.name} (${i.size}) x${i.qty}`).join('; ');
  const today = new Date();
  const dateStr = `${String(today.getDate()).padStart(2,'0')}/${String(today.getMonth()+1).padStart(2,'0')}/${today.getFullYear()}`;

  const newOrder = {
    id: 'DH' + String(orders.length + 1).padStart(3, '0'),
    email: document.getElementById('orderEmail').value.trim(),
    customerName: document.getElementById('orderName').value.trim(),
    phone: document.getElementById('orderPhone').value.trim(),
    address: document.getElementById('orderAddress').value.trim(),
    date: dateStr,
    itemsText,
    total,
    status: 'Đang chờ xác nhận'
  };

  orders.unshift(newOrder);
  cart = [];
  saveState();
  updateCartBadge();
  closeModal('checkoutModal');
  alert(`Đặt hàng thành công! Mã đơn hàng của bạn là ${newOrder.id}. Trạng thái: Đang chờ xác nhận.`);
}

// --- AUTH ---
function openAuthModal(tab = 'login') {
  switchAuthTab(tab);
  openModal('authModal');
}

function switchAuthTab(tab) {
  const isLogin = tab === 'login';
  document.getElementById('loginForm').classList.toggle('hidden', !isLogin);
  document.getElementById('registerForm').classList.toggle('hidden', isLogin);
  document.getElementById('tabLogin').className = isLogin
    ? 'py-3.5 text-[#0a6699] border-b-2 border-[#0a6699]'
    : 'py-3.5 text-slate-400 hover:text-slate-600';
  document.getElementById('tabRegister').className = !isLogin
    ? 'py-3.5 text-[#0a6699] border-b-2 border-[#0a6699]'
    : 'py-3.5 text-slate-400 hover:text-slate-600';
}

function fillDemo(role) {
  if (role === 'admin') {
    document.getElementById('loginIdentity').value = 'manhminh_admin';
    document.getElementById('loginPassword').value = '123';
  } else {
    document.getElementById('loginIdentity').value = 'canthu_haiphong';
    document.getElementById('loginPassword').value = '123';
  }
}

function handleLogin(e) {
  e.preventDefault();
  const id = document.getElementById('loginIdentity').value.trim().toLowerCase();
  const pw = document.getElementById('loginPassword').value;
  const found = users.find(u => (u.username.toLowerCase() === id || u.email.toLowerCase() === id) && u.password === pw);
  if (!found) {
    alert('Tên đăng nhập/Email hoặc mật khẩu không chính xác!');
    return;
  }
  currentUser = found;
  saveState();
  renderUserHeader();
  closeModal('authModal');
  if (found.role === 'Admin') {
    openAdminModal();
  }
}

function handleRegister(e) {
  e.preventDefault();
  const username = document.getElementById('regUsername').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;

  if (users.some(u => u.username.toLowerCase() === username.toLowerCase() || u.email.toLowerCase() === email.toLowerCase())) {
    alert('Tên đăng nhập hoặc Email đã tồn tại!');
    return;
  }
  const newUser = { username, email, password, role: 'Khách hàng' };
  users.push(newUser);
  currentUser = newUser;
  saveState();
  renderUserHeader();
  closeModal('authModal');
  alert('Tạo tài khoản cần thủ thành công!');
}

function logout() {
  currentUser = null;
  saveState();
  renderUserHeader();
}

function renderUserHeader() {
  const area = document.getElementById('userArea');
  if (!currentUser) {
    area.innerHTML = `<button onclick="openAuthModal('login')" class="px-4 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-full hover:bg-slate-50 transition">Đăng nhập</button>`;
    return;
  }
  const adminBtn = currentUser.role === 'Admin'
    ? `<button onclick="openAdminModal()" class="px-3 py-1.5 text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white rounded-full transition">Quản trị Admin</button>`
    : `<button onclick="openHistoryModal()" class="px-3 py-1.5 text-xs font-bold bg-sky-100 hover:bg-sky-200 text-[#0a6699] rounded-full transition">Đơn của tôi</button>`;
  area.innerHTML = `
    <div class="flex items-center gap-2">
      ${adminBtn}
      <span class="hidden sm:inline text-xs font-bold text-slate-700">${currentUser.username}</span>
      <button onclick="logout()" class="px-3 py-1.5 text-xs font-semibold text-slate-600 border border-slate-300 rounded-full hover:bg-slate-100">Đăng xuất</button>
    </div>
  `;
}

// --- ADMIN DASHBOARD ---
function openAdminModal() {
  switchAdminTab('products');
  openModal('adminModal');
}

function switchAdminTab(tab) {
  ['products', 'orders', 'users'].forEach(t => {
    document.getElementById('adminPane' + t.charAt(0).toUpperCase() + t.slice(1)).classList.toggle('hidden', t !== tab);
    const btn = document.getElementById('adminTab' + t.charAt(0).toUpperCase() + t.slice(1));
    btn.className = t === tab
      ? 'py-2.5 text-[#0a6699] border-b-2 border-[#0a6699]'
      : 'py-2.5 text-slate-400 hover:text-slate-700';
  });
  if (tab === 'products') renderAdminProducts();
  if (tab === 'orders') renderAdminOrders();
  if (tab === 'users') renderAdminUsers();
}

function renderAdminProducts() {
  document.getElementById('adminProductsTable').innerHTML = products.map(p => `
    <tr class="hover:bg-slate-50">
      <td class="py-2.5 px-3">
        <div class="w-11 h-11 rounded-lg bg-sky-100 flex items-center justify-center">${getIllustrationSVG(p.type, true)}</div>
      </td>
      <td class="py-2.5 px-3 font-bold text-slate-800">${p.adminName || p.name}</td>
      <td class="py-2.5 px-3 font-extrabold text-slate-900">${formatVND(p.price)}</td>
      <td class="py-2.5 px-3 text-right space-x-1.5 whitespace-nowrap">
        <button onclick="openProductForm('${p.id}')" class="px-3 py-1 bg-[#0ea5e9] hover:bg-[#0284c7] text-white text-xs font-bold rounded-md">Sửa</button>
        <button onclick="deleteAdminProduct('${p.id}')" class="px-3 py-1 bg-[#ef4444] hover:bg-[#dc2626] text-white text-xs font-bold rounded-md">Xóa</button>
      </td>
    </tr>
  `).join('');
}

function openProductForm(id = '') {
  const form = document.getElementById('adminProductForm');
  form.classList.remove('hidden');
  if (id) {
    const p = products.find(x => x.id === id);
    document.getElementById('adminFormTitle').textContent = 'Cập nhật thông tin sản phẩm';
    document.getElementById('editProductId').value = p.id;
    document.getElementById('prodNameInput').value = p.name;
    document.getElementById('prodPriceInput').value = p.price;
    document.getElementById('prodCatInput').value = p.category;
    document.getElementById('prodSizesInput').value = (p.sizes || []).join(', ');
    document.getElementById('prodDescInput').value = p.desc || '';
  } else {
    document.getElementById('adminFormTitle').textContent = 'Thêm sản phẩm đồ câu mới';
    document.getElementById('editProductId').value = '';
    form.reset();
  }
}

function closeProductForm() {
  document.getElementById('adminProductForm').classList.add('hidden');
}

function saveAdminProduct(e) {
  e.preventDefault();
  const id = document.getElementById('editProductId').value;
  const name = document.getElementById('prodNameInput').value.trim();
  const price = parseInt(document.getElementById('prodPriceInput').value, 10);
  const category = document.getElementById('prodCatInput').value;
  const sizes = document.getElementById('prodSizesInput').value.split(',').map(s => s.trim()).filter(Boolean);
  const desc = document.getElementById('prodDescInput').value.trim();
  const type = category === 'CAN_CAU' ? 'rod' : (category === 'MAY_CAU' ? 'reel' : 'lure');

  if (id) {
    const idx = products.findIndex(x => x.id === id);
    products[idx] = { ...products[idx], name, adminName: name, price, category, type, sizes, desc };
  } else {
    products.push({
      id: 'sp' + Date.now(),
      name,
      adminName: name,
      price,
      category,
      type,
      bg: 'bg-sky-100',
      sizes: sizes.length ? sizes : ['Tiêu chuẩn'],
      desc
    });
  }
  saveState();
  closeProductForm();
  renderAdminProducts();
  renderProducts();
}

function deleteAdminProduct(id) {
  if (!confirm('Bạn có chắc chắn muốn xóa sản phẩm này khỏi hệ thống?')) return;
  products = products.filter(p => p.id !== id);
  saveState();
  renderAdminProducts();
  renderProducts();
}

function renderAdminOrders() {
  const confirmedRevenue = orders
    .filter(o => o.status === 'Đã xác nhận')
    .reduce((sum, o) => sum + o.total, 0);
  document.getElementById('adminRevenueText').textContent = formatVND(confirmedRevenue);

  document.getElementById('adminOrdersTable').innerHTML = orders.map((o, idx) => {
    const isConfirmed = o.status === 'Đã xác nhận';
    return `
      <tr class="hover:bg-slate-50">
        <td class="py-3 px-3 font-bold text-slate-900">${o.email}</td>
        <td class="py-3 px-3 text-slate-500">${o.date}</td>
        <td class="py-3 px-3 text-slate-700">${o.itemsText}</td>
        <td class="py-3 px-3 font-extrabold text-slate-900 whitespace-nowrap">${formatVND(o.total)}</td>
        <td class="py-3 px-3 whitespace-nowrap">
          ${isConfirmed
            ? `<div class="text-[11px] font-bold text-[#16a34a] mb-1">Đã xác nhận</div>
               <span class="inline-block px-2.5 py-0.5 bg-slate-200 text-slate-600 text-[11px] font-semibold rounded">Xong</span>`
            : `<div class="text-[11px] font-bold text-[#ea580c] mb-1">Đang chờ xác nhận</div>
               <button onclick="confirmOrder(${idx})" class="px-2.5 py-1 bg-[#10b981] hover:bg-[#059669] text-white text-[11px] font-bold rounded shadow-xs">Xác nhận</button>`
          }
        </td>
      </tr>
    `;
  }).join('');
}

function confirmOrder(idx) {
  orders[idx].status = 'Đã xác nhận';
  saveState();
  renderAdminOrders();
}

function renderAdminUsers() {
  document.getElementById('adminUsersTable').innerHTML = users.map(u => `
    <tr class="hover:bg-slate-50">
      <td class="py-3 px-4 font-bold text-slate-900">${u.username}</td>
      <td class="py-3 px-4 text-slate-600">${u.email}</td>
      <td class="py-3 px-4 font-bold ${u.role === 'Admin' ? 'text-[#0a84c6]' : 'text-slate-700'}">${u.role}</td>
    </tr>
  `).join('');
}

// --- CUSTOMER HISTORY & INFO MODALS ---
function openHistoryModal() {
  const myOrders = orders.filter(o => o.email.toLowerCase() === currentUser.email.toLowerCase());
  const box = document.getElementById('customerOrdersList');
  if (myOrders.length === 0) {
    box.innerHTML = `<div class="text-center py-8 text-sm text-slate-400">Bạn chưa có đơn hàng nào.</div>`;
  } else {
    box.innerHTML = myOrders.map(o => `
      <div class="border border-slate-200 rounded-xl p-3.5 text-xs space-y-1">
        <div class="flex justify-between font-bold">
          <span class="text-[#0a6699]">Mã đơn: ${o.id} (${o.date})</span>
          <span class="${o.status === 'Đã xác nhận' ? 'text-green-600' : 'text-orange-600'}">${o.status}</span>
        </div>
        <div class="text-slate-700">${o.itemsText}</div>
        <div class="font-extrabold text-slate-900 pt-1">Tổng tiền: ${formatVND(o.total)}</div>
      </div>
    `).join('');
  }
  openModal('historyModal');
}

function openSizeGuideModal() {
  document.getElementById('infoModalContent').innerHTML = `
    <h3 class="text-lg font-extrabold text-[#0a6699] mb-3">BẢNG CHỌN SIZE CẦN &amp; MÁY CÂU CHUẨN</h3>
    <table class="w-full text-xs border border-slate-200 rounded-lg overflow-hidden">
      <thead class="bg-slate-100 font-bold text-slate-700">
        <tr><th class="p-2 border">Bộ môn câu</th><th class="p-2 border">Độ dài / Độ cứng cần</th><th class="p-2 border">Size máy &amp; Dây gợi ý</th></tr>
      </thead>
      <tbody class="text-slate-600">
        <tr><td class="p-2 border font-semibold">Câu Lure cá lóc/chẽm</td><td class="p-2 border">1m98 - 2m4 (Đọt M / MH)</td><td class="p-2 border">Máy 2500 - 3000 • Dù PE 1.5 - 2.0</td></tr>
        <tr><td class="p-2 border font-semibold">Câu Đài (Rô, Chép)</td><td class="p-2 border">3m6 - 5m4 (Độ cứng 4H - 5H)</td><td class="p-2 border">Trục 2.0 - 3.0 • Thẻo 1.2 - 1.5</td></tr>
        <tr><td class="p-2 border font-semibold">Câu Lục / Đánh xa bờ</td><td class="p-2 border">4m2 - 4m5 (Độ cứng BX / CX)</td><td class="p-2 border">Máy 5000 - 6000 • Cước 3.5 - 4.5</td></tr>
      </tbody>
    </table>
  `;
  openModal('infoModal');
}

function openContactModal() {
  document.getElementById('infoModalContent').innerHTML = `
    <h3 class="text-lg font-extrabold text-[#0a6699] mb-2">LIÊN HỆ &amp; TƯ VẤN ĐỒ CÂU</h3>
    <p class="text-xs text-slate-500 mb-4">Đội ngũ kỹ thuật CẦN THỦ VIỆT sẵn sàng tư vấn phối bộ cần - máy phù hợp nhất cho bạn.</p>
    <form onsubmit="event.preventDefault(); alert('Đã gửi yêu cầu tư vấn! Chúng tôi sẽ liên hệ lại qua SĐT/Zalo của bạn.'); closeModal('infoModal');" class="space-y-3">
      <input type="text" required placeholder="Họ tên cần thủ" class="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
      <input type="tel" required placeholder="Số điện thoại / Zalo" class="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg" />
      <textarea rows="3" required placeholder="Nhu cầu tư vấn (VD: Tư vấn combo câu lure cá lóc tầm giá 2 triệu...)" class="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"></textarea>
      <button type="submit" class="w-full py-2.5 bg-[#0a6699] text-white font-bold text-xs rounded-lg">GỬI YÊU CẦU TƯ VẤN</button>
    </form>
  `;
  openModal('infoModal');
}

function openModal(id) { document.getElementById(id).classList.remove('hidden'); }
function closeModal(id) { document.getElementById(id).classList.add('hidden'); }

// --- INIT ---
renderUserHeader();
renderProducts();
updateCartBadge();
