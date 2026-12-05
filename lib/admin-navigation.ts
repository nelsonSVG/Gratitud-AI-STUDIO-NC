export const ADMIN_NAV_GROUPS = [
  {
    label: 'Panel',
    items: [
      { label: 'Inicio', href: '/admin', icon: 'home' },
      { label: 'Copilot', href: '/admin/copilot', icon: 'copilot' },
    ],
  },
  {
    label: 'Gratitud Coffee',
    items: [{ label: 'Productos', href: '/admin/productos', icon: 'products' }],
  },
  {
    label: 'Eventos',
    items: [{ label: 'Calendario', href: '/admin/eventos', icon: 'events' }],
  },
  {
    label: 'Almas en Gratitud',
    items: [
      { label: 'Programas', href: '/admin/programas', icon: 'programs' },
      { label: 'Sesiones', href: '/admin/sesiones', icon: 'sessions' },
      { label: 'Citas', href: '/admin/citas', icon: 'appointments' },
    ],
  },
  {
    label: 'Administración',
    items: [
      { label: 'Asistentes', href: '/admin/asistentes', icon: 'assistants' },
      { label: 'Configuración', href: '/admin/ajustes', icon: 'settings' },
    ],
  },
] as const;

export function isAdminNavActive(pathname: string, href: string): boolean {
  if (href === '/admin') return pathname === '/admin';
  return pathname === href || pathname.startsWith(`${href}/`);
}
