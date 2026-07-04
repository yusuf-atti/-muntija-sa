import { BarChart3, BellRing, Boxes, CreditCard, MessageSquare, Package, ShoppingBag, TrendingUp } from 'lucide-react';

const metrics = [
  { label: 'الطلبات', value: '184', icon: ShoppingBag },
  { label: 'الأرباح', value: '١٢٤٬٥٠٠ ر.س', icon: TrendingUp },
  { label: 'العملاء', value: '1,260', icon: MessageSquare },
  { label: 'المنتجات', value: '47', icon: Boxes },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,_#fdfaf2_0%,_#f5efe4_100%)] px-6 py-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-soft backdrop-blur-xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-700">لوحة تحكم الأسرة المنتجة</p>
              <h1 className="text-3xl font-semibold text-slate-900">تابع الأداء والتوسع يوميًا</h1>
            </div>
            <div className="rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700">متصل الآن</div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-[1.5rem] border border-white/70 bg-white/80 p-5 shadow-soft">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-slate-500">{metric.label}</span>
                <metric.icon size={18} className="text-brand-700" />
              </div>
              <p className="text-3xl font-semibold text-slate-900">{metric.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-soft">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">الأرباح اليومية والشهرية</h2>
              <BarChart3 className="text-brand-700" />
            </div>
            <div className="mt-6 h-48 rounded-[1.25rem] bg-[linear-gradient(135deg,_rgba(109,133,66,0.14),_rgba(199,162,75,0.18))] p-4">
              <div className="flex h-full items-end gap-3">
                {[42, 68, 56, 82, 74, 95, 110].map((height) => (
                  <div key={height} className="flex-1 rounded-t-2xl bg-brand-700" style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-slate-900">الرسائل والإشعارات</h2>
                <BellRing className="text-brand-700" />
              </div>
              <div className="mt-4 space-y-3 text-sm text-slate-600">
                <p>• عميل جديد طلب منتجًا مخصصًا.</p>
                <p>• تم تحديث المخزون لمنتج الشموع.</p>
                <p>• كوبون خصم جديد جاهز للنشر.</p>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/70 bg-slate-950 p-6 text-white shadow-soft">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">إدارة الطلبات والشحن</h2>
                <Package />
              </div>
              <div className="mt-4 space-y-3 text-sm text-slate-300">
                <p>• 12 طلبًا في انتظار الشحن</p>
                <p>• 4 فواتير جاهزة</p>
                <p>• 3 شحنات قيد التتبع</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
