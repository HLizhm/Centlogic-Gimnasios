'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'

export default function BranchesPage() {
  const stats = [
    { label: 'Sucursales Activas', value: '4', subtext: 'de 5 totales' },
    { label: 'Miembros Totales', value: '1640', subtext: 'Todas las sucursales' },
    { label: 'Ingresos Totales', value: '$1,235,000', subtext: 'Este mes' },
    { label: 'Ocupación Promedio', value: '60.7%', subtext: 'De capacidad total' },
  ]

  const branches = [
    {
      name: 'GymPro Centro',
      address: 'Av. Reforma 123, Centro, CDMX',
      phone: '+52 55 1234 5678',
      email: 'centro@gympro.com',
      manager: 'Carlos Mendoza',
      schedule: 'Lun-Vie: 6am-11pm, Sáb-Dom: 7am-9pm',
      members: 450,
      capacity: 600,
      occupation: 75,
      income: '$315,000',
      status: 'Activa'
    },
    {
      name: 'GymPro Polanco',
      address: 'Av. Masaryk 567, Polanco, CDMX',
      phone: '+52 55 8765 4321',
      email: 'polanco@gympro.com',
      manager: 'María García',
      schedule: 'Lun-Dom: 5am-12am',
      members: 520,
      capacity: 650,
      occupation: 80,
      income: '$425,000',
      status: 'Activa'
    },
  ]

  return (
    <DashboardLayout role="ADMIN" userName="Admin Principal">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white">Gestión de Sucursales</h1>
            <p className="text-gray-400 mt-1">Administra las sucursales de tu gimnasio</p>
          </div>
          <button className="px-4 py-2 bg-accent-blue hover:bg-blue-600 text-white rounded-lg transition">
            + Nueva Sucursal
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-dark-card border border-dark-border rounded-lg p-6">
              <p className="text-sm text-gray-400">{stat.label}</p>
              <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.subtext}</p>
            </div>
          ))}
        </div>

        {/* Branches */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {branches.map((branch, idx) => (
            <div key={idx} className="bg-dark-card border border-dark-border rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{branch.name}</h3>
                  <p className="text-sm text-gray-400">{branch.address}</p>
                </div>
                <span className="px-2 py-1 bg-accent-green/20 text-accent-green text-xs rounded-full">
                  {branch.status}
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center space-x-2 text-sm">
                  <span className="text-gray-500">📞</span>
                  <span className="text-gray-300">{branch.phone}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <span className="text-gray-500">✉️</span>
                  <span className="text-gray-300">{branch.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <span className="text-gray-500">👤</span>
                  <span className="text-gray-300">Gerente: {branch.manager}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <span className="text-gray-500">🕐</span>
                  <span className="text-gray-300">{branch.schedule}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4 pt-4 border-t border-dark-border">
                <div>
                  <p className="text-xs text-gray-500">Miembros</p>
                  <p className="text-xl font-bold text-white">{branch.members}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Capacidad</p>
                  <p className="text-xl font-bold text-white">{branch.capacity}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Ocupación</p>
                  <p className={`text-xl font-bold ${branch.occupation >= 70 ? 'text-accent-green' : 'text-accent-orange'}`}>
                    {branch.occupation}%
                  </p>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Progreso de ocupación</span>
                  <span className="text-gray-400">{branch.members} / {branch.capacity}</span>
                </div>
                <div className="w-full bg-dark-border rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all ${branch.occupation >= 70 ? 'bg-accent-green' : 'bg-accent-orange'}`}
                    style={{ width: `${branch.occupation}%` }}
                  ></div>
                </div>
              </div>

              <div className="pt-4 border-t border-dark-border">
                <p className="text-xs text-gray-500 mb-1">Ingresos del Mes</p>
                <p className="text-2xl font-bold text-white">{branch.income}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
