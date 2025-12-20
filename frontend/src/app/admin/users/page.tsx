'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { useState } from 'react'

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState('')

  // Mock data
  const stats = [
    { label: 'Total Usuarios', value: '6', color: 'blue' },
    { label: 'Membresías Activas', value: '4', color: 'green' },
    { label: 'Pagos Pendientes', value: '2', color: 'red' },
  ]

  const users = [
    {
      code: 'CLI-1001',
      name: 'Carlos Mendoza',
      email: 'carlos@email.com',
      phone: '+52 555 1234',
      membership: 'Premium',
      status: 'activa',
      expires: '2024-07-15'
    },
    {
      code: 'CLI-1002',
      name: 'María García',
      email: 'maria@email.com',
      phone: '+52 555 5678',
      membership: 'Básica',
      status: 'activa',
      expires: '2024-04-14'
    },
    {
      code: 'CLI-1003',
      name: 'Juan Pérez',
      email: 'juan@email.com',
      phone: '+52 555 9012',
      membership: 'Premium',
      status: 'sin pagar',
      expires: '2024-01-10'
    },
    {
      code: 'CLI-1004',
      name: 'Ana Rodríguez',
      email: 'ana@email.com',
      phone: '+52 555 3456',
      membership: 'VIP',
      status: 'activa',
      expires: '2025-01-12'
    },
    {
      code: 'CLI-1005',
      name: 'Luis Torres',
      email: 'luis@email.com',
      phone: '+52 555 7890',
      membership: 'Básica',
      status: 'sin pagar',
      expires: '2024-01-05'
    },
    {
      code: 'CLI-1006',
      name: 'Sofía Martínez',
      email: 'sofia@email.com',
      phone: '+52 555 2468',
      membership: 'Premium',
      status: 'activa',
      expires: '2024-07-10'
    },
  ]

  const filtered = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <DashboardLayout role="ADMIN" userName="Admin Principal">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white">Gestión de Usuarios</h1>
            <p className="text-gray-400 mt-1">Administra los miembros de tu gimnasio</p>
          </div>
          <button className="px-4 py-2 bg-accent-blue hover:bg-blue-600 text-white rounded-lg transition flex items-center space-x-2">
            <span>+</span>
            <span>Agregar Usuario</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-dark-card border border-dark-border rounded-lg p-6">
              <p className="text-sm text-gray-400">{stat.label}</p>
              <p className="text-4xl font-bold text-white mt-2">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Filters and Table */}
        <div className="bg-dark-card border border-dark-border rounded-lg p-6">
          <div className="mb-6 flex items-center space-x-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Buscar por código, nombre o email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-dark-bg border border-dark-border rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-accent-blue"
              />
            </div>
            <select className="bg-dark-bg border border-dark-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent-blue">
              <option>Todos los estados</option>
              <option>Activos</option>
              <option>Sin pagar</option>
            </select>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-border">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Código</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Usuario</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Contacto</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Membresía</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Estado</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Vigencia</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((user, idx) => (
                  <tr key={idx} className="border-b border-dark-border hover:bg-dark-bg/50 transition">
                    <td className="py-4 px-4 text-sm text-white">{user.code}</td>
                    <td className="py-4 px-4">
                      <p className="text-sm font-medium text-white">{user.name}</p>
                    </td>
                    <td className="py-4 px-4">
                      <p className="text-sm text-gray-400">{user.email}</p>
                      <p className="text-xs text-gray-500">{user.phone}</p>
                    </td>
                    <td className="py-4 px-4 text-sm text-white">{user.membership}</td>
                    <td className="py-4 px-4">
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                        user.status === 'activa' ? 'bg-accent-green/20 text-accent-green' : 'bg-accent-red/20 text-accent-red'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-400">Vence: {user.expires}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-accent-blue hover:bg-dark-bg rounded transition">
                          ✏️
                        </button>
                        <button className="p-2 text-accent-red hover:bg-dark-bg rounded transition">
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
