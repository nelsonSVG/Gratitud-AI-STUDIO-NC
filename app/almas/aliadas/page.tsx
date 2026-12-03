import type { Metadata } from 'next';
import { AlmasAliadasView } from '@/components/almas/AlmasAliadasView';

export const metadata: Metadata = {
  title: 'Almas Aliadas · Almas en Gratitud',
  description:
    'Comunidad de terapeutas, facilitadores, oficios artesanales y proyectos conscientes aliados a Almas en Gratitud y Gratitud Coffee.',
};

export default function AlmasAliadasRoutePage() {
  return <AlmasAliadasView />;
}
