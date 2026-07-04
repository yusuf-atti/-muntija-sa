"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowLeft, Home } from 'lucide-react';

export default function SiteNav() {
  const router = useRouter();
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <>
      <div className="sticky top-0 z-40 border-b border-white/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {!isHome ? (
            <button
              type="button"
              onClick={() => router.back()}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-brand-50 hover:text-brand-700"
            >
              <ArrowLeft size={16} /> العودة
            </button>
          ) : <div />}

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-brand-300 bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700 transition hover:bg-brand-100"
          >
            <Home size={16} /> الرئيسية
          </Link>
        </div>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-white/70 bg-white/90 px-2 py-2 shadow-[0_-10px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl sm:hidden">
        <div className="mx-auto flex max-w-md items-center justify-around">
          {!isHome ? (
            <button
              type="button"
              onClick={() => router.back()}
              className="flex flex-col items-center rounded-full px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-brand-50 hover:text-brand-700"
            >
              <ArrowLeft size={18} />
              <span>العودة</span>
            </button>
          ) : <div className="w-1/3" />}
          <Link
            href="/"
            className="flex flex-col items-center rounded-full px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-brand-50 hover:text-brand-700"
          >
            <Home size={18} />
            <span>الرئيسية</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
