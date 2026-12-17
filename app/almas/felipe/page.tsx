import { redirect } from 'next/navigation';

/** La página de trayectoria ahora vive en /sobre-mi. */
export default function AlmasFelipeRedirectPage() {
  redirect('/sobre-mi');
}
