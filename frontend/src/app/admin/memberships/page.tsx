'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'

export default function MembershipsPage() {
  const memberships = [
    {
      name: 'Básica',
      type: 'Mensual',
      price: 399,
      status: 'Activa',
      features: ['Acceso a gimnasio', 'Vestuarios', 'Horario: 6am - 10pm']
    },
    {
      name: 'Premium',
      type: 'Mensual',
      price: 699,
      status: 'Activa',
      features: ['Todo lo de Básica', 'Clases grupales', 'Acceso 24/7', '1 invitado al mes']
    },
    {
      name: 'VIP',
      type: 'Mensual',
      price: 1299,
      status: 'Activa',
      features: ['Todo lo de Premium', 'Entrenador personal (4 sesiones)', 'Nutriólogo', 'Spa y sauna', 'Estacionamiento']
    },
    {
      name: 'Anual Básica',
      type: 'Anual',
      price: 3990,
      status: 'Activa',
      features: ['Acceso a gimnasio']
    },
  ]

  return (
    <DashboardLayout role="ADMIN" userName="Admin Principal">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white">Gestión de Membresías</h1>
            <p className="text-gray-400 mt-1">Administra los planes y precios de tu gimnasio</p>
          </div>
          <button className="px-4 py-2 bg-accent-blue hover:bg-blue-600 text-white rounded-lg transition">
            + Nueva Membresía
          </button>
        </div>

        <div className="text-sm text-gray-400 mb-4">
          4 membresías configuradas
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {memberships.map((membership, idx) => {
            const colors = ['border-t-accent-blue', 'border-t-accent-purple', 'border-t-accent-orange', 'border-t-accent-green']
            return (
              <div key={idx} className={`bg-dark-card border border-dark-border rounded-lg p-6 border-t-4 ${colors[idx % colors.length]}`}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{membership.name}</h3>
                    <p className="text-sm text-gray-400">{membership.type}</p>
                  </div>
                  <span className="px-2 py-1 bg-accent-green/20 text-accent-green text-xs rounded-full">
                    {membership.status}
                  </span>
                </div>

                <div className="mb-4">
                  <span className="text-3xl font-bold text-white">${membership.price}</span>
                  <span className="text-gray-400 text-sm"> MXN</span>
                </div>

                <ul className="space-y-2 mb-6">
                  {membership.features.map((feature, i) => (
                    <li key={i} className="flex items-start space-x-2 text-sm text-gray-300">
                      <span className="text-accent-green">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex space-x-2">
                  <button className="flex-1 py-2 bg-dark-border hover:bg-gray-700 text-white rounded-lg transition text-sm">
                    Editar
                  </button>
                  <button className="p-2 text-accent-red hover:bg-dark-bg rounded transition">
                    🗑️
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </DashboardLayout>
  )
}
