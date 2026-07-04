export type SellerUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  role: 'seller';
  createdAt: string;
};

export type SellerProduct = {
  id: string;
  title: string;
  price: number;
  category: string;
  description: string;
  imageUrl?: string;
  tags: string[];
  ownerEmail: string;
  ownerName: string;
  createdAt: string;
};

const USERS_KEY = 'sind-users';
const CURRENT_USER_KEY = 'sind-current-user';
const PRODUCTS_KEY = 'sind-products';

const defaultProducts: SellerProduct[] = [
  {
    id: 'default-1',
    title: 'بخور ملكي فاخر',
    price: 125,
    category: 'عطور',
    description: 'بخور فاخر مصنوع يدويًا بتركيبة عطرية مميزة.',
    tags: ['فخم', 'تراثي', 'هدايا'],
    ownerEmail: 'family@sind.com',
    ownerName: 'أسرة الزهور',
    createdAt: '2026-07-01',
  },
  {
    id: 'default-2',
    title: 'شمعة عطرية تراثية',
    price: 89,
    category: 'ديكور',
    description: 'شمعة عطرية مصنوعة يدويًا مع عبوة أنيقة.',
    tags: ['ديكور', 'أصيل', 'موسمي'],
    ownerEmail: 'family@sind.com',
    ownerName: 'أسرة الزهور',
    createdAt: '2026-07-02',
  },
];

function isBrowser() {
  return typeof window !== 'undefined';
}

export function getUsers(): SellerUser[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveUsers(users: SellerUser[]) {
  if (!isBrowser()) return;
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getCurrentUser(): SellerUser | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(CURRENT_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveCurrentUser(user: SellerUser | null) {
  if (!isBrowser()) return;
  if (user) {
    window.localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    window.localStorage.removeItem(CURRENT_USER_KEY);
  }
}

export function getProducts(): SellerProduct[] {
  if (!isBrowser()) return defaultProducts;
  try {
    const raw = window.localStorage.getItem(PRODUCTS_KEY);
    if (raw) return JSON.parse(raw);
    saveProducts(defaultProducts);
    return defaultProducts;
  } catch {
    return defaultProducts;
  }
}

export function saveProducts(products: SellerProduct[]) {
  if (!isBrowser()) return;
  window.localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

export function registerSeller(payload: Omit<SellerUser, 'id' | 'role' | 'createdAt'>) {
  const users = getUsers();
  if (users.some((user) => user.email.toLowerCase() === payload.email.toLowerCase())) {
    return { ok: false, message: 'هذا البريد مستخدم بالفعل' };
  }

  const user: SellerUser = {
    id: crypto.randomUUID(),
    role: 'seller',
    createdAt: new Date().toISOString(),
    ...payload,
  };

  users.push(user);
  saveUsers(users);
  saveCurrentUser(user);
  return { ok: true, user };
}

export function loginSeller(email: string, password: string) {
  const users = getUsers();
  const user = users.find(
    (entry) => entry.email.toLowerCase() === email.toLowerCase() && entry.password === password,
  );

  if (!user) {
    return { ok: false, message: 'البريد أو كلمة المرور غير صحيحة' };
  }

  saveCurrentUser(user);
  return { ok: true, user };
}

export function logoutSeller() {
  saveCurrentUser(null);
}

export function addProduct(product: Omit<SellerProduct, 'id' | 'createdAt'>) {
  const products = getProducts();
  const entry: SellerProduct = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...product,
  };
  const nextProducts = [entry, ...products];
  saveProducts(nextProducts);
  return entry;
}
