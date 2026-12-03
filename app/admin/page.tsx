import { redirect } from 'next/navigation';
import { ROUTES } from '@/lib/links';

export default function AdminIndexPage() {
  redirect(ROUTES.admin.catalogo);
}
