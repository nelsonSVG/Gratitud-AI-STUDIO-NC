import type {Metadata} from 'next';
import PaymentResult from '@/components/almas/magia/PaymentResult';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {robots: {index: false, follow: false}};

export default function Page({searchParams}: {searchParams: Promise<{ref?: string}>}) {
  return <PaymentResult searchParams={searchParams} />;
}
