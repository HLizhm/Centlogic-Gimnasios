'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'

export default function PromotionsPage() {
  const stats = [
    { label: 'Promociones Activas', value: '2', subtext: 'Disponibles ahora' },
    { label: 'Programadas', value: '1', subtext: 'Próximas promociones' },
    { label: 'Total Canjes', value: '157', subtext: 'Cupones utilizados' },
  ]

  const promotions = [
    {
      name: 'Bienvenida 2024',
      description: 'Primera membresía con 20% de descuento',
      discount: '20% de descuento',
      code: 'WELCOME2024',
      dates: '2024-01-01 - 2024-03-31',
      used: 45,
      max: 100,
      status: 'Activa'
    },
    {
      name: 'Amigo Referido',
      description: 'Descuento por traer un amigo',
      discount: '15% de descuento',
      code: 'AMIG015',
      dates: '2024-01-01 - 2024-12-31',
      used: 23,
      max: null,
      status: 'Activa'
    },
  ]

  return (
    <DashboardLayout role="ADMIN" userName="Admin Principal">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white">Gestión de Promociones</h1>
            <p className="text-gray-400 mt-1">Crea y administra promociones y descuentos</p>
          </div>
          <button className="px-4 py-2 bg-accent-blue hover:bg-blue-600 text-white rounded-lg transition">
            + Nueva Promoción
          </button>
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

        {/* Promotions */}
        <div className="bg-dark-card border border-dark-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-1">Todas las Promociones</h3>
          <p className="text-sm text-gray-400 mb-6">Gestiona promociones activas, programadas y finalizadas</p>

          <div className="space-y-4">
            {promotions.map((promo, idx) => (
              <div key={idx} className="bg-dark-bg border border-dark-border rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="text-xl font-bold text-white">{promo.name}</h4>
                      <span className="px-2 py-1 bg-accent-green/20 text-accent-green text-xs rounded-full">
                        {promo.status}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">{promo.description}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="p-2 text-accent-blue hover:bg-dark-card rounded transition">✏️</button>
                    <button className="p-2 text-accent-red hover:bg-dark-card rounded transition">🗑️</button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-500">Descuento</p>
                    <p className="text-sm text-white font-medium">{promo.discount}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Código</p>
                    <p className="text-sm text-white font-mono font-medium">{promo.code}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Vigencia</p>
                    <p className="text-sm text-white">{promo.dates}</p>
                  </div>
                </div>

                {promo.max && (
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Usos: {promo.used}</span>
                      <span className="text-gray-400">Máximo: {promo.max}</span>
                    </div>
                    <div className="w-full bg-dark-border rounded-full h-2">
                      <div 
                        className="bg-accent-green h-2 rounded-full transition-all"
                        style={{ width: `${(promo.used / promo.max) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
