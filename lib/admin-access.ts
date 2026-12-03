/** Disabled administration must fail closed, never bypass authentication. */
export function adminAccess(enabled: boolean, login: boolean, validSession: boolean) {
  if (!enabled) return 'disabled' as const;
  if (login || validSession) return 'allowed' as const;
  return 'unauthenticated' as const;
}
