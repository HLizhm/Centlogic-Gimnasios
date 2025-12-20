export type UserRole = 'ADMIN' | 'STAFF' | 'MEMBER'

export class AuthRouting {
  static getRedirectByRole(email: string): string {
    if (email.includes('admin')) {
      return '/admin/dashboard'
    }
    if (email.includes('staff')) {
      return '/staff/dashboard'
    }
    return '/member/dashboard'
  }

  static getDashboardByRole(role: UserRole): string {
    const roleMap: Record<UserRole, string> = {
      ADMIN: '/admin/dashboard',
      STAFF: '/staff/dashboard',
      MEMBER: '/member/dashboard'
    }
    return roleMap[role]
  }
}
