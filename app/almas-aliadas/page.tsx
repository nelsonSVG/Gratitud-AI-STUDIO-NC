import { redirect } from 'next/navigation';
import { ROUTES } from '@/lib/links';

export default function LegacyAlmasAliadasPage() {
  redirect(ROUTES.almas.aliadas);
}
