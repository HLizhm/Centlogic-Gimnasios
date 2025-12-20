'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface SidebarProps {
  role: 'ADMIN' | 'STAFF' | 'MEMBER'
}

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname()

  const adminMenuItems = [
    { icon: '📊', label: 'Dashboard', href: '/admin/dashboard' },
    { icon: '👥', label: 'Usuarios', href: '/admin/users' },
    { icon: '💳', label: 'Membresías', href: '/admin/memberships' },
    { icon: '📈', label: 'Ingresos', href: '/admin/income' },
    { icon: '📦', label: 'Productos', href: '/admin/products' },
    { icon: '🎁', label: 'Promociones', href: '/admin/promotions' },
    { icon: '🏢', label: 'Sucursales', href: '/admin/branches' },
  ]

  const staffMenuItems = [
    { icon: '📊', label: 'Dashboard', href: '/staff/dashboard' },
    { icon: '👥', label: 'Usuarios', href: '/staff/users' },
    { icon: '💳', label: 'Membresías', href: '/staff/memberships' },
    { icon: '📦', label: 'Productos', href: '/staff/products' },
    { icon: '✅', label: 'Check-in', href: '/staff/checkin' },
  ]

  const memberMenuItems = [
    { icon: '📊', label: 'Dashboard', href: '/member/dashboard' },
    { icon: '📅', label: 'Mi Membresía', href: '/member/membership' },
    { icon: '📖', label: 'Historial', href: '/member/history' },
  ]

  const menuItems = role === 'ADMIN' ? adminMenuItems : role === 'STAFF' ? staffMenuItems : memberMenuItems

  return (
    <aside className="fixed left-0 top-0 h-screen w-56 bg-dark-secondary border-r border-dark-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-dark-border">
        <Link href={`/${role.toLowerCase()}/dashboard`} className="flex items-center space-x-2">
          <div className="text-2xl">🏋️</div>
          <span className="text-xl font-bold text-white">GymPro</span>
        </Link>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-accent-blue text-white'
                  : 'text-gray-400 hover:bg-dark-card hover:text-white'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-dark-border">
        <div className="text-xs text-gray-500 text-center">
          © 2025 Centlogic GYM
        </div>
      </div>
    </aside>
  )
}
