"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { loginSeller } from '@/app/lib/seller-store';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = loginSeller(form.email, form.password);

    if (result.ok) {
      setMessage({ type: 'success', text: 'تم تسجيل الدخول بنجاح. جاري الانتقال إلى لوحة الأسرة المنتجة...' });
      setTimeout(() => router.push('/seller'), 800);
    } else {
      setMessage({ type: 'error', text: result.message || 'البريد أو كلمة المرور غير صحيحة.' });
    }
  };

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,_#fdfaf2_0%,_#f5efe4_100%)] px-6 py-10 lg:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-soft backdrop-blur-xl lg:flex-row lg:items-center">
        <div className="flex-1 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">
            <ShieldCheck size={16} /> تسجيل الدخول إلى سند
          </div>
          <h1 className="text-3xl font-semibold text-slate-900">مرحبًا بك مرة أخرى</h1>
          <p className="text-slate-600">ادخل إلى لوحة الأسرة المنتجة أو المتجر وابدأ إدارة أعمالك بذكاء.</p>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-md rounded-[1.5rem] border border-slate-200 bg-slate-950 p-6 text-white">
          {message ? (
            <div className={`mb-4 rounded-2xl px-4 py-3 text-sm ${message.type === 'success' ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'}`}>
              {message.text}
            </div>
          ) : null}

          <label className="mb-2 block text-sm text-slate-300">البريد الإلكتروني</label>
          <input
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            type="email"
            className="mb-4 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 outline-none"
            placeholder="name@example.com"
            required
          />

          <label className="mb-2 block text-sm text-slate-300">كلمة المرور</label>
          <input
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            type="password"
            className="mb-4 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 outline-none"
            placeholder="••••••••"
            required
          />

          <button type="submit" className="w-full rounded-full bg-gold px-4 py-3 font-semibold text-slate-950 hover:bg-yellow-400">
            تسجيل الدخول
          </button>

          <div className="mt-4 flex items-center justify-between text-sm text-slate-400">
            <Link href="/register" className="text-gold hover:text-yellow-400">إنشاء حساب جديد</Link>
            <Link href="/" className="flex items-center gap-1 hover:text-white"><ArrowLeft size={14} /> العودة</Link>
          </div>
        </form>
      </div>
    </main>
  );
}
