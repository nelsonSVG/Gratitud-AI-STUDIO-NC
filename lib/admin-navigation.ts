export const ADMIN_NAV_GROUPS = [
  {
    label: 'Panel',
    items: [
      { label: 'Inicio', href: '/admin', icon: 'home' },
      { label: 'Copilot', href: '/admin/copilot', icon: 'copilot' },
      { label: 'Notificaciones', href: '/admin/notificaciones', icon: 'bell' },
    ],
  },
  {
    label: 'Gratitud Coffee',
    items: [
      { label: 'Productos', href: '/admin/productos', icon: 'products' },
      { label: 'Pedidos', href: '/admin/pedidos', icon: 'orders' },
      { label: 'Funnels', href: '/admin/funnels', icon: 'events' },
    ],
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
      { label: 'Leads del Arcano', href: '/admin/leads', icon: 'leads' },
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
