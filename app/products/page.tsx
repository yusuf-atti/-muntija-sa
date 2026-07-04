"use client";

import { useEffect, useMemo, useState } from 'react';
import { Heart, Search, ShoppingCart } from 'lucide-react';
import { getProducts, type SellerProduct } from '@/app/lib/seller-store';

const staticProducts: SellerProduct[] = [
  { id: 'static-1', title: 'بخور فاخر', price: 125, category: 'عطور', description: 'منتج أصيل مصنوع يدويًا بعناية.', tags: ['فخم', 'تراثي'], ownerEmail: 'demo@sind.com', ownerName: 'سند', createdAt: '' },
  { id: 'static-2', title: 'شمعة تراثية', price: 89, category: 'ديكور', description: 'شمعة عطرية مع عبوة راقية.', tags: ['ديكور', 'أصيل'], ownerEmail: 'demo@sind.com', ownerName: 'سند', createdAt: '' },
  { id: 'static-3', title: 'صابون وورد', price: 65, category: 'عناية', description: 'صابون طبيعي بعناصر مريحة.', tags: ['طبيعي', 'عناية'], ownerEmail: 'demo@sind.com', ownerName: 'سند', createdAt: '' },
  { id: 'static-4', title: 'هدايا رمضان', price: 99, category: 'موسمي', description: 'مجموعة هدايا احتفالية.', tags: ['موسمي', 'هدايا'], ownerEmail: 'demo@sind.com', ownerName: 'سند', createdAt: '' },
];

export default function ProductsPage() {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<SellerProduct[]>([]);

  useEffect(() => {
    const merged = [...staticProducts, ...getProducts()];
    setProducts(merged);
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const haystack = `${product.title} ${product.category} ${product.description}`.toLowerCase();
      return haystack.includes(query.toLowerCase());
    });
  }, [products, query]);

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,_#fdfaf2_0%,_#f5efe4_100%)] px-6 py-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-soft backdrop-blur-xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-700">المتجر</p>
              <h1 className="text-3xl font-semibold text-slate-900">اكتشف منتجات الأسر المنتجة</h1>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3">
              <Search size={18} className="text-slate-500" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} className="w-full bg-transparent text-sm outline-none" placeholder="ابحث عن منتج..." />
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <div key={product.id} className="overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/80 shadow-soft">
              {product.imageUrl ? (
                <img src={product.imageUrl} alt={product.title} className="h-40 w-full object-cover" />
              ) : (
                <div className="h-40 bg-[linear-gradient(135deg,_rgba(109,133,66,0.2),_rgba(199,162,75,0.22))]" />
              )}
              <div className="p-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">{product.category}</span>
                  <button className="rounded-full bg-slate-100 p-2 text-slate-600 hover:text-brand-700"><Heart size={16} /></button>
                </div>
                <h2 className="text-lg font-semibold text-slate-900">{product.title}</h2>
                <p className="mt-2 text-sm text-slate-500">{product.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-semibold text-slate-900">{product.price} ر.س</span>
                  <button className="flex items-center gap-2 rounded-full bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800">
                    <ShoppingCart size={16} /> أضف
                  </button>
                </div>
                <p className="mt-3 text-xs text-slate-400">من: {product.ownerName}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
