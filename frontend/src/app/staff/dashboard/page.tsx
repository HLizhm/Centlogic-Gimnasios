'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'

export default function StaffDashboard() {
  const stats = [
    { label: 'Check-ins Hoy', value: '89', subtext: 'Miembros registrados' },
    { label: 'Ocupación Actual', value: '65%', subtext: 'Capacidad del gimnasio' },
    { label: 'Ventas Realizadas', value: '12', subtext: '$8,450 en productos' },
  ]

  const recentActivity = [
    { member: 'Carlos Mendoza', action: 'Check-in', time: '14:23', membership: 'Premium' },
    { member: 'María García', action: 'Check-in', time: '14:15', membership: 'Básica' },
    { member: 'Juan Pérez', action: 'Check-out', time: '14:05', membership: 'VIP' },
    { member: 'Ana López', action: 'Check-in', time: '13:50', membership: 'Premium' },
  ]

  const upcomingTasks = [
    { task: 'Revisar equipos de pesas', time: '15:00', priority: 'Alta' },
    { task: 'Limpieza de vestidores', time: '16:00', priority: 'Media' },
    { task: 'Inventario de toallas', time: '17:00', priority: 'Baja' },
  ]

  return (
    <DashboardLayout role="STAFF" userName="Personal">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Panel del Personal</h1>
          <p className="text-gray-400 mt-1">Gestiona las operaciones diarias</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-dark-card border border-dark-border rounded-lg p-6">
              <p className="text-sm text-gray-400">{stat.label}</p>
              <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.subtext}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div className="bg-dark-card border border-dark-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-1">Actividad Reciente</h3>
            <p className="text-sm text-gray-400 mb-6">Check-ins y check-outs</p>

            <div className="space-y-4">
              {recentActivity.map((activity, idx) => (
                <div key={idx} className="flex items-center justify-between pb-4 border-b border-dark-border last:border-0">
                  <div>
                    <p className="text-white font-medium">{activity.member}</p>
                    <p className="text-sm text-gray-400">{activity.membership}</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-1 ${activity.action === 'Check-in' ? 'bg-accent-green/20 text-accent-green' : 'bg-accent-blue/20 text-accent-blue'} text-xs rounded-full`}>
                      {activity.action}
                    </span>
                    <p className="text-sm text-gray-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Tasks */}
          <div className="bg-dark-card border border-dark-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-1">Tareas Pendientes</h3>
            <p className="text-sm text-gray-400 mb-6">Actividades programadas</p>

            <div className="space-y-4">
              {upcomingTasks.map((task, idx) => (
                <div key={idx} className="flex items-center justify-between pb-4 border-b border-dark-border last:border-0">
                  <div>
                    <p className="text-white font-medium">{task.task}</p>
                    <p className="text-sm text-gray-400">{task.time}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    task.priority === 'Alta' ? 'bg-accent-red/20 text-accent-red' :
                    task.priority === 'Media' ? 'bg-accent-orange/20 text-accent-orange' :
                    'bg-accent-blue/20 text-accent-blue'
                  }`}>
                    {task.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

