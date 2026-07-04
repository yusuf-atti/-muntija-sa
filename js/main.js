const products = [
  {
    id: 1,
    name: 'سلة يدوية من الخيزران',
    price: 189,
    category: 'handmade',
    description: 'سلة أنيقة مصنوعة يدويًا من الخيزران مع تفاصيل فاخرة.',
    tags: ['مستدام', 'مزينة', 'هدايا']
  },
  {
    id: 2,
    name: 'مخبوزات عائلية',
    price: 95,
    category: 'food',
    description: 'مجموعة من المخبوزات التقليدية مع مكونات محلية.',
    tags: ['طازج', 'محلي', 'مميز']
  },
  {
    id: 3,
    name: 'حافظة جلدية',
    price: 260,
    category: 'accessories',
    description: 'حافظة فاخرة مصنوعة يدويًا من الجلد الطبيعي.',
    tags: ['فخم', 'جلد', 'تقليدي']
  },
  {
    id: 4,
    name: 'شاي أخضر عضوي',
    price: 120,
    category: 'eco',
    description: 'شاي عضوي من مزارع محلية مع عبوة صديقة للبيئة.',
    tags: ['عضوي', 'صديق للبيئة', 'تراثي']
  }
];

const state = {
  cart: JSON.parse(localStorage.getItem('ibtakir-cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('ibtakir-wishlist') || '[]'),
  theme: localStorage.getItem('ibtakir-theme') || 'light',
  user: JSON.parse(localStorage.getItem('ibtakir-current-user') || 'null')
};

function saveState() {
  localStorage.setItem('ibtakir-cart', JSON.stringify(state.cart));
  localStorage.setItem('ibtakir-wishlist', JSON.stringify(state.wishlist));
  localStorage.setItem('ibtakir-theme', state.theme);
  if (state.user) {
    localStorage.setItem('ibtakir-current-user', JSON.stringify(state.user));
  } else {
    localStorage.removeItem('ibtakir-current-user');
  }
}

function getUsers() {
  return JSON.parse(localStorage.getItem('ibtakir-users') || '[]');
}

function saveUsers(users) {
  localStorage.setItem('ibtakir-users', JSON.stringify(users));
}

function updateAuthUI() {
  const actions = document.querySelector('.topbar-actions');
  if (!actions) return;

  const existingProfile = actions.querySelector('[data-auth-link]');
  const existingLogout = actions.querySelector('#logout-btn');
  if (existingProfile) existingProfile.remove();
  if (existingLogout) existingLogout.remove();

  if (state.user) {
    const profileLink = document.createElement('a');
    profileLink.href = 'profile.html';
    profileLink.className = 'btn btn-outline';
    profileLink.setAttribute('data-auth-link', 'true');
    profileLink.textContent = `مرحبا ${state.user.name}`;
    actions.appendChild(profileLink);

    const button = document.createElement('button');
    button.id = 'logout-btn';
    button.type = 'button';
    button.className = 'btn btn-secondary';
    button.textContent = 'خروج';
    button.addEventListener('click', () => {
      state.user = null;
      saveState();
      updateAuthUI();
      showToast('تم تسجيل الخروج بنجاح');
    });
    actions.appendChild(button);
  } else {
    const loginLink = document.createElement('a');
    loginLink.href = 'login.html';
    loginLink.className = 'btn btn-outline';
    loginLink.textContent = 'تسجيل الدخول';
    actions.appendChild(loginLink);
  }
}

function guardProtectedPage() {
  const protectedPages = ['checkout.html', 'dashboard.html', 'profile.html'];
  const currentPage = window.location.pathname.split('/').pop();
  if (protectedPages.includes(currentPage) && !state.user) {
    showToast('يرجى تسجيل الدخول للوصول لهذه الصفحة');
    setTimeout(() => {
      window.location.href = `login.html?redirect=${encodeURIComponent(currentPage)}`;
    }, 600);
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove('show'), 2200);
}

function updateCartCount() {
  const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('#cart-count').forEach((el) => {
    el.textContent = count;
  });
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  const existing = state.cart.find((item) => item.id === productId);
  if (existing) existing.qty += 1;
  else state.cart.push({ ...product, qty: 1 });
  saveState();
  updateCartCount();
  showToast(`${product.name} أضيف إلى السلة`);
}

function toggleWishlist(productId) {
  if (state.wishlist.includes(productId)) {
    state.wishlist = state.wishlist.filter((id) => id !== productId);
    showToast('تم حذف المنتج من المفضلة');
  } else {
    state.wishlist.push(productId);
    showToast('تم إضافة المنتج إلى المفضلة');
  }
  saveState();
  renderProducts();
}

function renderFeaturedProducts() {
  const container = document.getElementById('featured-products');
  if (!container) return;
  container.innerHTML = products.slice(0, 3).map((product) => `
    <article class="glass-card product-card">
      <span class="badge">${product.category}</span>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <strong>${product.price} ر.س</strong>
      <div class="product-actions">
        <a class="btn btn-outline" href="product.html?id=${product.id}">تفاصيل</a>
        <button class="btn btn-primary" data-add="${product.id}" type="button">أضف</button>
      </div>
    </article>
  `).join('');
}

function renderProducts() {
  const container = document.getElementById('products-list');
  if (!container) return;
  const searchValue = document.getElementById('product-search')?.value?.toLowerCase() || '';
  const categoryValue = document.getElementById('category-filter')?.value || 'all';
  const filtered = products.filter((product) => {
    const matchesSearch = [product.name, product.description, product.tags.join(' ')].join(' ').toLowerCase().includes(searchValue);
    const matchesCategory = categoryValue === 'all' || product.category === categoryValue;
    const matchesWishlist = !document.body.dataset.wishlistOnly || state.wishlist.includes(product.id);
    return matchesSearch && matchesCategory && matchesWishlist;
  });
  container.innerHTML = filtered.length ? filtered.map((product) => `
    <article class="glass-card product-card">
      <span class="badge">${product.category}</span>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <strong>${product.price} ر.س</strong>
      <div class="product-actions">
        <a class="btn btn-outline" href="product.html?id=${product.id}">تفاصيل</a>
        <button class="btn btn-primary" data-add="${product.id}" type="button">أضف</button>
        <button class="btn btn-secondary" data-wishlist="${product.id}" type="button">${state.wishlist.includes(product.id) ? '💚' : '♡'}</button>
      </div>
    </article>
  `).join('') : '<p class="glass-card">لا توجد منتجات تطابق الفلاتر.</p>';
}

function renderCart() {
  const container = document.getElementById('cart-items');
  if (!container) return;
  if (!state.cart.length) {
    container.innerHTML = '<p>السلة فارغة.</p>';
    return;
  }
  container.innerHTML = state.cart.map((item) => `
    <div class="glass-card" style="padding:14px; margin-bottom:10px;">
      <strong>${item.name}</strong>
      <p>${item.price} ر.س × ${item.qty}</p>
      <button class="btn btn-secondary" data-remove="${item.id}" type="button">إزالة</button>
    </div>
  `).join('');
  updateSummary();
}

function updateSummary() {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = subtotal > 0 ? 30 : 0;
  const finalTotal = Math.max(subtotal - discount, 0);
  const subtotalEl = document.getElementById('subtotal');
  const discountEl = document.getElementById('discount');
  const totalEl = document.getElementById('total');
  if (subtotalEl) subtotalEl.textContent = `${subtotal} ر.س`;
  if (discountEl) discountEl.textContent = `${discount} ر.س`;
  if (totalEl) totalEl.textContent = `${finalTotal} ر.س`;
  const checkoutTotal = document.getElementById('checkout-total');
  if (checkoutTotal) checkoutTotal.textContent = `${finalTotal} ر.س`;
}

function applyCoupon() {
  const input = document.getElementById('coupon-input');
  if (!input) return;
  if (input.value.trim().toLowerCase() === 'montaj') {
    showToast('تم تطبيق كوبون الخصم بنجاح');
  } else {
    showToast('الكوبون غير صالح');
  }
}

function initTheme() {
  document.body.classList.toggle('dark', state.theme === 'dark');
  document.querySelectorAll('.theme-toggle').forEach((button) => {
    button.textContent = state.theme === 'dark' ? '☀️' : '🌙';
  });
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  saveState();
  initTheme();
}

function initProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id'));
  const product = products.find((item) => item.id === id);
  if (!product) return;
  document.getElementById('product-name').textContent = product.name;
  document.getElementById('product-description').textContent = product.description;
  document.getElementById('product-price').textContent = `${product.price} ر.س`;
  document.getElementById('product-tags').innerHTML = product.tags.map((tag) => `<span class="badge">${tag}</span>`).join('');
  document.getElementById('add-detail-btn').addEventListener('click', () => addToCart(product.id));
}

function renderProfilePage() {
  const nameEl = document.getElementById('profile-name');
  const emailEl = document.getElementById('profile-email');
  const phoneEl = document.getElementById('profile-phone');
  const ordersEl = document.getElementById('profile-orders');
  if (!nameEl || !emailEl || !phoneEl || !ordersEl) return;

  const user = state.user;
  if (!user) return;
  nameEl.textContent = user.name;
  emailEl.textContent = user.email;
  phoneEl.textContent = user.phone || 'غير متوفر';
  ordersEl.innerHTML = `
    <div class="glass-card" style="padding: 12px; margin-bottom: 8px;">
      <strong>طلب #1024</strong>
      <p>حقيبة جلدية — تم التوصيل</p>
    </div>
    <div class="glass-card" style="padding: 12px;">
      <strong>طلب #1042</strong>
      <p>شاي عضوي — قيد التحضير</p>
    </div>
  `;
}

function handleForms() {
  document.getElementById('checkout-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    showToast('تم تأكيد الطلب بنجاح');
  });

  document.getElementById('login-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;
    const users = getUsers();
    const foundUser = users.find((user) => user.email === email && user.password === password);
    if (!foundUser) {
      showToast('البريد أو كلمة المرور غير صحيحة');
      return;
    }
    state.user = { id: foundUser.id, name: foundUser.name, email: foundUser.email };
    saveState();
    updateAuthUI();
    const params = new URLSearchParams(window.location.search);
    const redirect = params.get('redirect') || 'profile.html';
    showToast('تم تسجيل الدخول بنجاح');
    setTimeout(() => {
      window.location.href = redirect;
    }, 600);
  });

  document.getElementById('register-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim().toLowerCase();
    const password = document.getElementById('register-password').value;
    const phone = document.getElementById('register-phone').value.trim();

    const users = getUsers();
    const exists = users.some((user) => user.email === email);
    if (!name || !email || !password) {
      showToast('يرجى تعبئة الحقول المطلوبة');
      return;
    }
    if (exists) {
      showToast('هذا البريد مستخدم مسبقًا');
      return;
    }

    const newUser = { id: Date.now(), name, email, password, phone };
    users.push(newUser);
    saveUsers(users);
    state.user = { id: newUser.id, name: newUser.name, email: newUser.email };
    saveState();
    updateAuthUI();
    showToast('تم إنشاء الحساب بنجاح');
    setTimeout(() => {
      window.location.href = 'profile.html';
    }, 600);
  });

  document.getElementById('contact-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    showToast('تم إرسال الرسالة بنجاح');
  });
  document.getElementById('ai-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = document.getElementById('ai-input').value;
    document.getElementById('ai-output').innerHTML = `
أفكار مبتكرة:
- اسم تجاري: ${input.slice(0, 8)} نور
- وصف احترافي: منتج أصيل مصمم لتقديم تجربة مميزة للعملاء.
- سعر مقترح: 179 ر.س
- خطة تسويق: شارك المنتج عبر قصص Instagram ومحتوى قصير.
    `;
    showToast('تم إنشاء المساعد الذكي');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateCartCount();
  updateAuthUI();
  guardProtectedPage();
  renderProfilePage();
  renderFeaturedProducts();
  renderProducts();
  renderCart();
  initProductDetail();
  handleForms();
  updateSummary();

  document.querySelectorAll('.theme-toggle').forEach((button) => {
    button.addEventListener('click', toggleTheme);
  });

  document.addEventListener('click', (event) => {
    const addButton = event.target.closest('[data-add]');
    if (addButton) {
      addToCart(Number(addButton.dataset.add));
    }
    const wishlistButton = event.target.closest('[data-wishlist]');
    if (wishlistButton) {
      toggleWishlist(Number(wishlistButton.dataset.wishlist));
    }
    const removeButton = event.target.closest('[data-remove]');
    if (removeButton) {
      const id = Number(removeButton.dataset.remove);
      state.cart = state.cart.filter((item) => item.id !== id);
      saveState();
      updateCartCount();
      renderCart();
      showToast('تم إزالة المنتج من السلة');
    }
  });

  document.getElementById('product-search')?.addEventListener('input', renderProducts);
  document.getElementById('category-filter')?.addEventListener('change', renderProducts);
  document.getElementById('toggle-wishlist')?.addEventListener('click', () => {
    const isOnlyWishlist = document.body.dataset.wishlistOnly === 'true';
    document.body.dataset.wishlistOnly = isOnlyWishlist ? 'false' : 'true';
    renderProducts();
  });
  document.getElementById('coupon-btn')?.addEventListener('click', applyCoupon);
});
