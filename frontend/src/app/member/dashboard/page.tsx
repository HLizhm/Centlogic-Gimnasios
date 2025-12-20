'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'

export default function MemberDashboard() {
  const membershipData = {
    plan: 'Premium',
    code: 'GYM-2024-0247',
    expiryDate: '2024-06-15',
    status: 'Activa'
  }

  const stats = [
    { label: 'Visitas este Mes', value: '18', subtext: '+3 vs mes anterior' },
    { label: 'Días Restantes', value: '45', subtext: 'De tu membresía' },
    { label: 'Clases Asistidas', value: '12', subtext: 'Este mes' },
  ]

  const recentVisits = [
    { date: '2024-01-20', time: '18:30', duration: '1h 45min' },
    { date: '2024-01-18', time: '17:00', duration: '2h 10min' },
    { date: '2024-01-16', time: '19:15', duration: '1h 30min' },
  ]

  const upcomingClasses = [
    { name: 'Yoga', date: '2024-01-22', time: '08:00', instructor: 'Ana Torres' },
    { name: 'Spinning', date: '2024-01-23', time: '19:00', instructor: 'Carlos Ruiz' },
  ]

  return (
    <DashboardLayout role="MEMBER" userName="Juan Pérez">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Mi Portal</h1>
          <p className="text-gray-400 mt-1">Bienvenido de nuevo</p>
        </div>

        {/* Membership Card */}
        <div className="bg-gradient-to-r from-accent-blue to-accent-purple rounded-lg p-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-white/80">Tu Membresía</p>
              <h3 className="text-2xl font-bold text-white mt-1">{membershipData.plan}</h3>
              <p className="text-sm text-white/80 mt-4">Código de Miembro</p>
              <p className="text-3xl font-mono font-bold text-white mt-1">{membershipData.code}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-white/80">Vencimiento</p>
              <p className="text-lg font-semibold text-white mt-1">{membershipData.expiryDate}</p>
              <span className="inline-block mt-2 px-3 py-1 bg-white/20 text-white text-xs rounded-full">
                {membershipData.status}
              </span>
            </div>
          </div>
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
          {/* Recent Visits */}
          <div className="bg-dark-card border border-dark-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-1">Visitas Recientes</h3>
            <p className="text-sm text-gray-400 mb-6">Historial de asistencia</p>

            <div className="space-y-4">
              {recentVisits.map((visit, idx) => (
                <div key={idx} className="flex items-center justify-between pb-4 border-b border-dark-border last:border-0">
                  <div>
                    <p className="text-white font-medium">{visit.date}</p>
                    <p className="text-sm text-gray-400">{visit.time}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-medium">{visit.duration}</p>
                    <p className="text-sm text-gray-400">Duración</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Classes */}
          <div className="bg-dark-card border border-dark-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-1">Clases Programadas</h3>
            <p className="text-sm text-gray-400 mb-6">Tus próximas clases</p>

            <div className="space-y-4">
              {upcomingClasses.map((cls, idx) => (
                <div key={idx} className="pb-4 border-b border-dark-border last:border-0">
                  <p className="text-white font-medium">{cls.name}</p>
                  <p className="text-sm text-gray-400 mt-1">{cls.date} • {cls.time}</p>
                  <p className="text-sm text-gray-400">Instructor: {cls.instructor}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

