import { Sidebar } from './Sidebar'
import { DashboardHeader } from './DashboardHeader'

interface DashboardLayoutProps {
  children: React.ReactNode
  role: 'ADMIN' | 'STAFF' | 'MEMBER'
  userName?: string
}

export function DashboardLayout({ children, role, userName }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-dark-bg">
      <Sidebar role={role} />
      <DashboardHeader userName={userName} />
      <main className="ml-56 pt-16">
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  )
}
