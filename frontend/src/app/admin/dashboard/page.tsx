'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'

export default function AdminDashboard() {
  const stats = [
    { label: 'Miembros Activos', value: '1,234', change: '+12.5%', positive: true },
    { label: 'Ingresos del Mes', value: '$88,000', change: '+23.1%', positive: true },
    { label: 'Asistencias Hoy', value: '342', subtext: 'De 1,234 miembros' },
    { label: 'Membresías por Vencer', value: '48', subtext: 'En los próximos 7 días' },
  ]

  const recentMembers = [
    { name: 'Ana López', plan: 'Premium', date: '2024-01-20', status: 'Activa' },
    { name: 'Pedro Sánchez', plan: 'Básica', date: '2024-01-19', status: 'Activa' },
    { name: 'Laura Torres', plan: 'VIP', date: '2024-01-18', status: 'Activa' },
  ]

  const pendingPayments = [
    { name: 'Jorge Ramírez', plan: 'Premium', amount: '$699', due: '2024-01-25' },
    { name: 'Sofía Martínez', plan: 'Básica', amount: '$399', due: '2024-01-26' },
  ]

  return (
    <DashboardLayout role="ADMIN" userName="Admin Principal">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Panel de Administración</h1>
          <p className="text-gray-400 mt-1">Resumen general del gimnasio</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-dark-card border border-dark-border rounded-lg p-6">
              <p className="text-sm text-gray-400">{stat.label}</p>
              <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
              {stat.change && (
                <p className={`text-sm mt-1 ${stat.positive ? 'text-accent-green' : 'text-accent-red'}`}>
                  {stat.change} vs mes anterior
                </p>
              )}
              {stat.subtext && (
                <p className="text-xs text-gray-500 mt-1">{stat.subtext}</p>
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Members */}
          <div className="bg-dark-card border border-dark-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-1">Miembros Recientes</h3>
            <p className="text-sm text-gray-400 mb-6">Últimas inscripciones</p>

            <div className="space-y-4">
              {recentMembers.map((member, idx) => (
                <div key={idx} className="flex items-center justify-between pb-4 border-b border-dark-border last:border-0">
                  <div>
                    <p className="text-white font-medium">{member.name}</p>
                    <p className="text-sm text-gray-400">{member.plan}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-400">{member.date}</p>
                    <span className="px-2 py-1 bg-accent-green/20 text-accent-green text-xs rounded-full">
                      {member.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Payments */}
          <div className="bg-dark-card border border-dark-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-1">Pagos Pendientes</h3>
            <p className="text-sm text-gray-400 mb-6">Próximos a vencer</p>

            <div className="space-y-4">
              {pendingPayments.map((payment, idx) => (
                <div key={idx} className="flex items-center justify-between pb-4 border-b border-dark-border last:border-0">
                  <div>
                    <p className="text-white font-medium">{payment.name}</p>
                    <p className="text-sm text-gray-400">{payment.plan}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">{payment.amount}</p>
                    <p className="text-sm text-gray-400">{payment.due}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
