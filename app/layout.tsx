import './globals.css';
import type { Metadata } from 'next';
import { Tajawal } from 'next/font/google';

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['200', '300', '400', '500', '700', '800'],
});

export const metadata: Metadata = {
  title: 'سند | منصة الأسر المنتجة',
  description: 'منصة عربية متكاملة للأسر المنتجة لإدارة المنتجات والذكاء الاصطناعي والتجارة الإلكترونية.',
};

import SiteNav from '@/app/components/SiteNav';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={tajawal.className}>
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
