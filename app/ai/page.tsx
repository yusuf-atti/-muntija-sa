import { Bot, BrainCircuit, Compass, Gem, Sparkles, TrendingUp } from 'lucide-react';

const ideas = [
  'بخور فاخر بالتمر الهندي',
  'شموع عطرية بعبارة رمضانية',
  'صابون طبيعي بالورد',
  'أكواب فاخرة بتصميم عربي حديث',
];

export default function AIPage() {
  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,_#fdfaf2_0%,_#f5efe4_100%)] px-6 py-8 lg:px-10">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-soft backdrop-blur-xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-700">مساعد الذكاء الاصطناعي</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">من الفكرة إلى العلامة التجارية في دقائق</h1>
            <p className="mt-4 text-slate-600">يوفر لك هذا القسم اقتراحات للمنتجات، تطوير الهوية، كتابة المحتوى، والتسعير الذكي بطريقة احترافية وسريعة.</p>
          </div>
          <div className="rounded-[1.5rem] bg-slate-950 p-6 text-white">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-white/10 p-3"><Bot /></div>
              <div>
                <p className="text-sm text-slate-400">الحالة الحالية</p>
                <p className="font-semibold">وضع تجريبي جاهز للاتصال بالـ API</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6">
            <div className="flex items-center gap-3">
              <BrainCircuit className="text-brand-700" />
              <h2 className="text-xl font-semibold text-slate-900">اقتراحات المنتجات</h2>
            </div>
            <div className="mt-4 space-y-3">
              {ideas.map((idea) => (
                <div key={idea} className="rounded-2xl border border-brand-100 bg-white p-4 text-sm text-slate-700">
                  {idea}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-3">
                <Gem className="text-brand-700" />
                <h3 className="text-lg font-semibold text-slate-900">تطوير العلامة التجارية</h3>
              </div>
              <p className="mt-3 text-sm text-slate-600">اسم البراند: سِند • شعار: مزيج من الحرف العربي والدفء • الألوان: أخضر زيتوني وذهبي فاخر.</p>
            </div>
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-3">
                <TrendingUp className="text-brand-700" />
                <h3 className="text-lg font-semibold text-slate-900">تحليل السوق</h3>
              </div>
              <p className="mt-3 text-sm text-slate-600">الطلب مرتفع على الهدايا التراثية، المنتجات العطرية، والتغليف الفاخر خلال المناسبات.</p>
            </div>
            <div className="rounded-[1.5rem] border border-brand-100 bg-brand-50 p-6">
              <div className="flex items-center gap-3">
                <Sparkles className="text-brand-700" />
                <h3 className="text-lg font-semibold text-slate-900">توليد المحتوى</h3>
              </div>
              <p className="mt-3 text-sm text-slate-600">يمكنك توليد أوصاف منتجات، منشورات سوشيال ميديا، رسائل واتساب، ومحتوى تسويقي جاهز للنشر.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
