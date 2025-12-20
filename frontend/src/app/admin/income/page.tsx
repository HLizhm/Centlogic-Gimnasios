'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { useState } from 'react'

export default function IncomePage() {
  const [year, setYear] = useState('2024')

  const stats = [
    { label: 'Ingresos del Mes', value: '$88,000', change: '+23.1%', positive: true },
    { label: 'Membresías', value: '$67,000', subtext: '76% del total' },
    { label: 'Productos', value: '$21,000', subtext: '24% del total' },
    { label: 'Promedio Diario', value: '$2,933', subtext: 'Últimos 30 días' },
  ]

  const monthlyData = [
    { month: 'Ene', amount: 45000 },
    { month: 'Feb', amount: 52000 },
    { month: 'Mar', amount: 48000 },
    { month: 'Abr', amount: 67000 },
    { month: 'May', amount: 71000 },
    { month: 'Jun', amount: 69000 },
  ]

  const maxAmount = Math.max(...monthlyData.map(d => d.amount))

  return (
    <DashboardLayout role="ADMIN" userName="Admin Principal">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white">Ingresos y Finanzas</h1>
            <p className="text-gray-400 mt-1">Análisis de ingresos y rendimiento financiero</p>
          </div>
          <select 
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="bg-dark-card border border-dark-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent-blue"
          >
            <option>2024</option>
            <option>2023</option>
          </select>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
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
          {/* Chart */}
          <div className="bg-dark-card border border-dark-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-1">Ingresos Totales</h3>
            <p className="text-sm text-gray-400 mb-6">Últimos 6 meses</p>

            <div className="space-y-4">
              {monthlyData.map((data, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">{data.month}</span>
                    <span className="text-white font-medium">${data.amount.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-dark-border rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-accent-blue to-accent-purple h-3 rounded-full transition-all"
                      style={{ width: `${(data.amount / maxAmount) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Distribution */}
          <div className="bg-dark-card border border-dark-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-1">Distribución de Ingresos</h3>
            <p className="text-sm text-gray-400 mb-6">Por tipo de membresía</p>

            <div className="flex items-center justify-center mb-6">
              <div className="relative w-48 h-48">
                {/* Simplified pie chart representation */}
                <div className="absolute inset-0 rounded-full border-8 border-accent-blue" style={{ clipPath: 'polygon(50% 50%, 50% 0%, 100% 0%, 100% 100%, 50% 100%)' }}></div>
                <div className="absolute inset-0 rounded-full border-8 border-accent-green" style={{ clipPath: 'polygon(50% 50%, 100% 50%, 100% 100%, 50% 100%)' }}></div>
                <div className="absolute inset-0 rounded-full border-8 border-accent-orange" style={{ clipPath: 'polygon(50% 50%, 50% 100%, 0% 100%, 0% 50%)' }}></div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-accent-blue"></div>
                  <span className="text-sm text-gray-300">Básica</span>
                </div>
                <span className="text-sm font-semibold text-white">35%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-accent-green"></div>
                  <span className="text-sm text-gray-300">Premium</span>
                </div>
                <span className="text-sm font-semibold text-white">45%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-accent-orange"></div>
                  <span className="text-sm text-gray-300">VIP</span>
                </div>
                <span className="text-sm font-semibold text-white">20%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
