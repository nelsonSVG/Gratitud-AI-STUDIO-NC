import {randomBytes, scryptSync, timingSafeEqual} from 'node:crypto';

export type UserRole = 'owner' | 'admin' | 'editor' | 'docente' | 'viewer';

export const ROLE_LABELS: Record<UserRole, string> = {
  owner: 'Propietario',
  admin: 'Administrador',
  editor: 'Editor',
  docente: 'Docente',
  viewer: 'Lector',
};

export function isUserRole(value: unknown): value is UserRole {
  return value === 'owner' || value === 'admin' || value === 'editor' || value === 'docente' || value === 'viewer';
}

export function canManageUsers(role: string | undefined): boolean {
  return role === 'owner' || role === 'admin';
}

export function canManageTargetUser(role: string | undefined, targetRole: string): boolean {
  return role === 'owner' || (role === 'admin' && targetRole !== 'owner');
}

export function canEditSettings(role: string | undefined): boolean {
  return role === 'owner' || role === 'admin';
}

export function canPreviewPayment(role: string | undefined): boolean {
  return canEditSettings(role) || role === 'editor' || role === 'docente';
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(':');
  if (!salt || !hash) return false;
  const computed = scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, 'hex');
  return computed.length === expected.length && timingSafeEqual(computed, expected);
}
