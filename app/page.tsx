import { ArrowLeft, Bot, Compass, Gem, ShieldCheck, Sparkles, Store, TrendingUp } from 'lucide-react';
import Link from 'next/link';

const featuredProducts = [
  {
    title: 'بخور ملكي فاخر',
    price: '١٢٥ ر.س',
    badge: 'الأكثر مبيعًا',
  },
  {
    title: 'شمعة عطرية تراثية',
    price: '٨٩ ر.س',
    badge: 'جديد',
  },
  {
    title: 'صابون طبيعي بالورد',
    price: '٦٥ ر.س',
    badge: 'مميز',
  },
];

const stats = [
  { label: 'أسر منتجة', value: '2.4K+' },
  { label: 'طلبات شهريًا', value: '18K' },
  { label: 'نمو الأرباح', value: '+142%' },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(199,162,75,0.18),_transparent_38%),linear-gradient(135deg,_#fdfaf2_0%,_#f5efe4_100%)] text-slate-900">
      <section className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-4 sm:px-6 sm:py-6 lg:gap-10 lg:px-8 lg:py-16">
        <header className="flex flex-col gap-3 rounded-[1.5rem] border border-white/70 bg-white/80 px-4 py-4 shadow-soft backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:px-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-700 via-brand-500 to-gold text-lg font-bold text-white shadow-lg">
              <svg viewBox="0 0 64 64" className="h-6 w-6" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 18C18 18 24 12 32 12C40 12 46 18 46 26C46 34 40 38 32 42C26 45 22 49 22 55" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                <path d="M22 18H42" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                <circle cx="32" cy="32" r="24" stroke="white" strokeOpacity="0.35" strokeWidth="2"/>
              </svg>
            </div>
            <div>
              <p className="text-lg font-semibold text-slate-900">سند</p>
              <p className="text-sm text-slate-500">منصة الأسر المنتجة</p>
            </div>
          </div>
          <nav className="flex flex-wrap items-center gap-2 text-sm font-medium text-slate-700 sm:gap-4">
            <Link href="#products" className="rounded-full px-3 py-2 hover:bg-brand-50 hover:text-brand-700">المنتجات</Link>
            <Link href="#ai" className="rounded-full px-3 py-2 hover:bg-brand-50 hover:text-brand-700">الذكاء الاصطناعي</Link>
            <Link href="#families" className="rounded-full px-3 py-2 hover:bg-brand-50 hover:text-brand-700">الأسر المنتجة</Link>
            <Link href="/login" className="rounded-full border border-brand-300 px-4 py-2 text-brand-700 hover:bg-brand-50">تسجيل الدخول</Link>
            <Link href="/register" className="rounded-full bg-brand-700 px-4 py-2 text-white hover:bg-brand-800">إنشاء حساب</Link>
          </nav>
        </header>

        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-8">
          <div className="space-y-5 rounded-[1.5rem] border border-white/60 bg-white/70 p-4 shadow-soft backdrop-blur-xl sm:p-6 lg:p-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">
              <Sparkles size={16} /> منصة عربية فاخرة للأسر المنتجة
            </div>
            <h1 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
              حول أفكار الأسر المنتجة إلى علامة تجارية عالمية.
            </h1>
            <p className="max-w-2xl text-base text-slate-600 sm:text-lg">
              سند هي منصة احترافية تجمع بين التجارة الإلكترونية، الذكاء الاصطناعي، والتسويق، لتمكين الأسر المنتجة من الابتكار والتوسع بثقة.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/register" className="rounded-full bg-brand-700 px-5 py-3 text-center font-semibold text-white hover:bg-brand-800">
                إنشاء حساب مجاني
              </Link>
              <Link href="/login" className="rounded-full border border-brand-300 px-5 py-3 text-center font-semibold text-brand-700 hover:bg-brand-50">
                تسجيل الدخول
              </Link>
              <Link href="/seller" className="rounded-full border border-brand-300 bg-brand-50 px-5 py-3 text-center font-semibold text-brand-700 hover:bg-brand-100">
                أنا أسرة منتجة
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label} className="rounded-2xl border border-slate-200 bg-white/80 p-4">
                  <p className="text-2xl font-bold text-slate-900">{item.value}</p>
                  <p className="text-sm text-slate-500">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-white/70 bg-slate-950 p-4 text-white shadow-soft sm:p-6 lg:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">مساعد الذكاء الاصطناعي</p>
                <h2 className="text-2xl font-semibold">اكتشف منتجًا جديدًا اليوم</h2>
              </div>
              <div className="rounded-full bg-white/10 p-3"><Bot /></div>
            </div>
            <div className="mt-6 space-y-3">
              {['اقتراح منتجات جديدة', 'تطوير الهوية التجارية', 'توليد المحتوى التسويقي', 'تحليل السوق والسعر'].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3">
                  <Sparkles size={16} className="text-gold" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-10">
        <div className="mb-4 flex flex-col gap-2 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-700">المنتجات المميزة</p>
            <h3 className="text-2xl font-semibold text-slate-900">منتجات مثالية للأسر المنتجة</h3>
          </div>
          <Link href="/products" className="text-sm font-semibold text-brand-700 hover:text-brand-800">عرض الكل</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {featuredProducts.map((product) => (
            <div key={product.title} className="rounded-[1.25rem] border border-white/70 bg-white/80 p-4 shadow-soft backdrop-blur-xl sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">{product.badge}</span>
                <div className="rounded-full bg-gold/20 p-2 text-gold"><Store size={16} /></div>
              </div>
              <h4 className="text-xl font-semibold text-slate-900">{product.title}</h4>
              <p className="mt-2 text-sm text-slate-500">منتج أصيل مصنوع يدويًا بعناية وتفاصيل راقية.</p>
              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="text-lg font-semibold text-slate-900">{product.price}</span>
                <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">أضف</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="ai" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-16">
        <div className="grid gap-4 rounded-[1.5rem] border border-white/70 bg-white/80 p-4 shadow-soft backdrop-blur-xl sm:p-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6 lg:p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-700">الذكاء الاصطناعي</p>
            <h3 className="mt-2 text-3xl font-semibold text-slate-900">مساعد ذكي يرافقك من الفكرة إلى البيع</h3>
            <p className="mt-4 text-slate-600">يقدم لك اقتراحات للمنتجات، تطوير الهوية، كتابة المحتوى، التسعير، والتحليل السوقي بكل سهولة.</p>
            <div className="mt-6 space-y-4">
              {[
                { icon: Compass, title: 'ابتكار المنتجات', copy: 'اقتراح أفكار جديدة تناسب السوق والهوية.' },
                { icon: Gem, title: 'الهوية التجارية', copy: 'إنشاء اسم، ألوان، ورسائل موجزة للعلامة.' },
                { icon: ShieldCheck, title: 'تحليل السوق', copy: 'توقع الطلب ومتابعة المنافسين بذكاء.' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4">
                  <div className="rounded-full bg-brand-50 p-2 text-brand-700"><item.icon size={18} /></div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{item.title}</h4>
                    <p className="text-sm text-slate-500">{item.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[1.25rem] bg-slate-950 p-4 text-white sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-white/10 p-3"><Bot /></div>
              <div>
                <p className="text-sm text-slate-400">مثال على الإخراج</p>
                <p className="font-semibold">اقتراح منتج: بخور ملكي بالتمر الهندي</p>
              </div>
            </div>
            <div className="mt-6 space-y-4 text-sm text-slate-300">
              <p>• لماذا سينجح: يجمع بين الأصالة والطلب في المناسبات.</p>
              <p>• تكلفة الإنتاج: 35 ر.س للقطعة.</p>
              <p>• هامش الربح: 58%.</p>
              <p>• أفضل وقت البيع: رمضان، العيد، والهدايا الاحتفالية.</p>
            </div>
            <Link href="/ai" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 font-semibold text-slate-950 hover:bg-yellow-400">
              تجربة المساعد <ArrowLeft size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section id="families" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-16">
        <div className="rounded-[1.5rem] border border-white/70 bg-gradient-to-r from-brand-700 to-brand-900 p-4 text-white shadow-soft sm:p-6 lg:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-100">الأسر المنتجة</p>
              <h3 className="mt-2 text-3xl font-semibold">منصة ترفع من قيمة العمل اليدوي وترسخ حضورًا عالميًا</h3>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-xl">
              <div className="flex items-center gap-2"><TrendingUp size={18} /> <span>تنمو المبيعات بنسبة 142%</span></div>
            </div>
          </div>
        </div>
      </section>

      <footer className="mx-auto mt-6 max-w-7xl px-4 pb-6 sm:px-6 sm:pb-10 lg:px-8">
        <div className="rounded-[1.25rem] border border-white/70 bg-white/70 px-4 py-4 text-center text-sm text-slate-600 shadow-soft backdrop-blur-xl sm:px-6">
          جميع الحقوق محفوظة لفريق بصمتنا عطاء © 2026
        </div>
      </footer>

      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-white/70 bg-white/90 px-2 py-2 shadow-[0_-10px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl sm:hidden">
        <div className="mx-auto flex max-w-md items-center justify-around">
          <Link href="/" className="flex flex-col items-center rounded-full px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-brand-50 hover:text-brand-700">
            <span className="text-base">🏠</span>
            <span>الرئيسية</span>
          </Link>
          <Link href="/products" className="flex flex-col items-center rounded-full px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-brand-50 hover:text-brand-700">
            <span className="text-base">🛍️</span>
            <span>المتجر</span>
          </Link>
          <Link href="/ai" className="flex flex-col items-center rounded-full px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-brand-50 hover:text-brand-700">
            <span className="text-base">🤖</span>
            <span>AI</span>
          </Link>
          <Link href="/login" className="flex flex-col items-center rounded-full px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-brand-50 hover:text-brand-700">
            <span className="text-base">👤</span>
            <span>حسابي</span>
          </Link>
        </div>
      </nav>
    </main>
  );
}
