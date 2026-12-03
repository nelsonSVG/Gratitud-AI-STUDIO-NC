import type {Metadata} from 'next';
import {Manrope} from 'next/font/google';
import PageTracker from '@/components/almas/magia/PageTracker';
import './course.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--almas-font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.ALMAS_APP_URL || 'https://almasengratitud.com'),
  title: {default: 'Almas en Gratitud', template: '%s | Almas en Gratitud'},
  verification: {other: {'facebook-domain-verification': 'ql5fpwq174svrmyi7s1odqcq54vv28'}},
};

export default function AlmasLayout({children}: {children: React.ReactNode}) {
  return (
    <div className={`${manrope.variable} almas-magia min-h-screen overflow-x-clip bg-[#FAF8F4] text-[#2D2D2C] antialiased selection:bg-[#FF6100]/15 selection:text-[#2D2D2C]`}>
      <PageTracker />
      {children}
    </div>
  );
}
