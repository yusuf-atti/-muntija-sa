"use client";

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { addProduct, getCurrentUser, getProducts, logoutSeller, registerSeller, loginSeller, type SellerProduct, type SellerUser } from '@/app/lib/seller-store';

export default function SellerPanel() {
  const [currentUser, setCurrentUser] = useState<SellerUser | null>(null);
  const [products, setProducts] = useState<SellerProduct[]>([]);
  const [mode, setMode] = useState<'login' | 'register'>('register');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [productForm, setProductForm] = useState({ title: '', price: '', category: '', description: '', imageUrl: '' });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setCurrentUser(getCurrentUser());
    setProducts(getProducts());
  }, []);

  const stats = useMemo(() => {
    const totalValue = products.reduce((sum, product) => sum + product.price, 0);
    return {
      products: products.length,
      value: totalValue,
      families: new Set(products.map((product) => product.ownerEmail)).size,
    };
  }, [products]);

  const handleAuth = (event: React.FormEvent) => {
    event.preventDefault();
    if (mode === 'register') {
      const result = registerSeller({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });
      setMessage(result.ok ? 'تم إنشاء الحساب بنجاح' : result.message || 'حدث خطأ');
      if (result.ok) setCurrentUser(result.user!);
    } else {
      const result = loginSeller(form.email, form.password);
      setMessage(result.ok ? 'تم تسجيل الدخول بنجاح' : result.message || 'حدث خطأ');
      if (result.ok) setCurrentUser(result.user!);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === 'string') {
        setProductForm((prev) => ({ ...prev, imageUrl: result }));
        setImagePreview(result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddProduct = (event: React.FormEvent) => {
    event.preventDefault();
    if (!currentUser) {
      setMessage('سجل دخولك أولًا لإضافة منتج');
      return;
    }

    const product = addProduct({
      title: productForm.title,
      price: Number(productForm.price),
      category: productForm.category,
      description: productForm.description,
      imageUrl: productForm.imageUrl || undefined,
      tags: ['جديد', 'مميز'],
      ownerEmail: currentUser.email,
      ownerName: currentUser.name,
    });

    setProducts([product, ...products]);
    setProductForm({ title: '', price: '', category: '', description: '', imageUrl: '' });
    setImagePreview(null);
    setMessage('تم رفع المنتج بنجاح');
  };

  return (
    <section className="mx-auto max-w-6xl rounded-[2rem] border border-white/70 bg-white/80 p-4 shadow-soft backdrop-blur-xl sm:p-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-700">لوحة الأسر المنتجة</p>
          <h2 className="mt-2 text-3xl font-semibold text-slate-900">ابدأ بعرض منتجاتك والانتشار مع سند</h2>
          <p className="mt-3 max-w-2xl text-slate-600">أنشئ حسابًا للأسرة المنتجة، ثم ارفع منتجاتك ليظهروا مباشرة في المتجر.</p>
        </div>
        <div className="rounded-[1.25rem] border border-brand-100 bg-brand-50 px-4 py-3 text-sm text-brand-700">
          {currentUser ? `مرحبًا ${currentUser.name}` : 'تجربة مجانية للأسر المنتجة'}
        </div>
      </div>

      {message ? <div className="mt-5 rounded-2xl border border-brand-100 bg-brand-50 px-4 py-3 text-sm text-brand-700">{message}</div> : null}

      {!currentUser ? (
        <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[1.5rem] bg-slate-950 p-6 text-white">
            <h3 className="text-xl font-semibold">إنشاء حساب جديد</h3>
            <p className="mt-2 text-sm text-slate-300">ابدأ بإنشاء هوية الأسرة المنتجة الخاصة بك وتعرّف على أدوات العرض والتسويق.</p>
            <div className="mt-5 space-y-3 text-sm text-slate-300">
              <p>• عرض المنتجات مباشرة في المتجر</p>
              <p>• إدارة الأسعار والوصف</p>
              <p>• الوصول إلى لوحة الإحصاءات</p>
            </div>
          </div>

          <form onSubmit={handleAuth} className="rounded-[1.5rem] border border-slate-200 bg-white p-6">
            <div className="mb-4 flex gap-2">
              <button type="button" className={`rounded-full px-4 py-2 text-sm font-semibold ${mode === 'register' ? 'bg-brand-700 text-white' : 'bg-slate-100 text-slate-700'}`} onClick={() => setMode('register')}>إنشاء حساب</button>
              <button type="button" className={`rounded-full px-4 py-2 text-sm font-semibold ${mode === 'login' ? 'bg-brand-700 text-white' : 'bg-slate-100 text-slate-700'}`} onClick={() => setMode('login')}>تسجيل الدخول</button>
            </div>

            {mode === 'register' ? (
              <>
                <label className="mb-3 block text-sm text-slate-700">اسم الأسرة أو المسؤول<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none" required /></label>
                <label className="mb-3 block text-sm text-slate-700">البريد الإلكتروني<input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} type="email" className="mt-1 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none" required /></label>
                <label className="mb-3 block text-sm text-slate-700">رقم الهاتف<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="mt-1 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none" /></label>
              </>
            ) : null}

            <label className="mb-3 block text-sm text-slate-700">كلمة المرور<input value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} type="password" className="mt-1 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none" required /></label>
            <button className="w-full rounded-full bg-brand-700 px-4 py-3 font-semibold text-white hover:bg-brand-800">{mode === 'register' ? 'إنشاء الحساب' : 'تسجيل الدخول'}</button>
          </form>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6">
            <h3 className="text-xl font-semibold text-slate-900">رفع منتج جديد</h3>
            <form onSubmit={handleAddProduct} className="mt-4 space-y-3">
              <input value={productForm.title} onChange={(e) => setProductForm({ ...productForm, title: e.target.value })} className="w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="اسم المنتج" required />
              <input value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} type="number" className="w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="السعر" required />
              <input value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })} className="w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="الفئة" required />
              <textarea value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} className="w-full rounded-2xl border border-slate-200 px-4 py-3" placeholder="وصف المنتج" rows={4} required />
              <label className="block text-sm text-slate-600">صورة المنتج</label>
              <input type="file" accept="image/*" onChange={handleFileChange} className="w-full rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-sm text-slate-700" />
              {imagePreview ? (
                <div className="overflow-hidden rounded-3xl border border-slate-200">
                  <img src={imagePreview} alt="معاينة المنتج" className="h-44 w-full object-cover" />
                </div>
              ) : null}
              <button className="w-full rounded-full bg-brand-700 px-4 py-3 font-semibold text-white hover:bg-brand-800">رفع المنتج للعرض</button>
            </form>
          </div>

          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-[1.25rem] border border-slate-200 bg-white p-4">
                <p className="text-sm text-slate-500">عدد المنتجات</p>
                <p className="mt-1 text-2xl font-semibold text-slate-900">{stats.products}</p>
              </div>
              <div className="rounded-[1.25rem] border border-slate-200 bg-white p-4">
                <p className="text-sm text-slate-500">القيمة المجمعة</p>
                <p className="mt-1 text-2xl font-semibold text-slate-900">{stats.value} ر.س</p>
              </div>
              <div className="rounded-[1.25rem] border border-slate-200 bg-white p-4">
                <p className="text-sm text-slate-500">الأسر المشاركة</p>
                <p className="mt-1 text-2xl font-semibold text-slate-900">{stats.families}</p>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6">
              <h3 className="text-xl font-semibold text-slate-900">منتجاتك الحالية</h3>
              <div className="mt-4 space-y-3">
                {products.map((product) => (
                  <div key={product.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                    {product.imageUrl ? (
                      <img src={product.imageUrl} alt={product.title} className="h-36 w-full object-cover" />
                    ) : (
                      <div className="h-36 bg-slate-200" />
                    )}
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-slate-900">{product.title}</p>
                          <p className="text-sm text-slate-500">{product.category} • {product.price} ر.س</p>
                        </div>
                        <span className="rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">{product.ownerName}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-8 flex justify-center">
        <Link href="/products" className="rounded-full bg-slate-950 px-5 py-3 font-semibold text-white hover:bg-brand-700">زيارة المتجر</Link>
      </div>
    </section>
  );
}
