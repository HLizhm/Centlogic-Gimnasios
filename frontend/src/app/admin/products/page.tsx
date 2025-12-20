'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { useState } from 'react'

export default function ProductsPage() {
  const [category, setCategory] = useState('all')

  const stats = [
    { label: 'Total Productos', value: '6', subtext: 'Productos registrados' },
    { label: 'Valor Inventario', value: '$64,690', subtext: 'Valor total en stock' },
    { label: 'Stock Bajo', value: '1', subtext: 'Requieren reabastecimiento', color: 'orange' },
    { label: 'Agotados', value: '1', subtext: 'Sin existencias', color: 'red' },
  ]

  const products = [
    { name: 'Proteína Whey 2kg', category: 'Suplementos', price: 899, stock: 45, sold: 120, status: 'Disponible' },
    { name: 'Toalla Gym Premium', category: 'Accesorios', price: 149, stock: 78, sold: 89, status: 'Disponible' },
    { name: 'Shaker 700ml', category: 'Accesorios', price: 89, stock: 5, sold: 156, status: 'Stock Bajo' },
    { name: 'Guantes de entrenamiento', category: 'Accesorios', price: 249, stock: 32, sold: 67, status: 'Disponible' },
    { name: 'Pre-Entreno 300g', category: 'Suplementos', price: 599, stock: 0, sold: 98, status: 'Agotado' },
    { name: 'Barra de Proteína', category: 'Snacks', price: 35, stock: 120, sold: 340, status: 'Disponible' },
  ]

  const categories = ['Todas las categorías', 'Suplementos', 'Accesorios', 'Snacks']

  return (
    <DashboardLayout role="ADMIN" userName="Admin Principal">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white">Gestión de Productos</h1>
            <p className="text-gray-400 mt-1">Administra el inventario y productos de tu gimnasio</p>
          </div>
          <button className="px-4 py-2 bg-accent-blue hover:bg-blue-600 text-white rounded-lg transition">
            + Agregar Producto
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-dark-card border border-dark-border rounded-lg p-6">
              <div className="flex items-start justify-between mb-2">
                <p className="text-sm text-gray-400">{stat.label}</p>
                {stat.color === 'orange' && <span className="text-accent-orange">⚠️</span>}
                {stat.color === 'red' && <span className="text-accent-red">⛔</span>}
              </div>
              <p className={`text-3xl font-bold ${stat.color === 'orange' ? 'text-accent-orange' : stat.color === 'red' ? 'text-accent-red' : 'text-white'}`}>{stat.value}</p>
              <p className="text-xs text-gray-500 mt-1">{stat.subtext}</p>
            </div>
          ))}
        </div>

        {/* Products Table */}
        <div className="bg-dark-card border border-dark-border rounded-lg p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-white mb-1">Inventario de Productos</h3>
            <p className="text-sm text-gray-400">Lista completa de productos disponibles</p>
          </div>

          <div className="mb-4">
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-dark-bg border border-dark-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent-blue"
            >
              {categories.map((cat, idx) => (
                <option key={idx} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-border">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Producto</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Categoría</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Precio</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Stock</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Vendidos</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Estado</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product, idx) => (
                  <tr key={idx} className="border-b border-dark-border hover:bg-dark-bg/50 transition">
                    <td className="py-4 px-4 text-sm font-medium text-white">{product.name}</td>
                    <td className="py-4 px-4 text-sm text-gray-400">{product.category}</td>
                    <td className="py-4 px-4 text-sm text-white">${product.price}</td>
                    <td className="py-4 px-4 text-sm">
                      <span className={product.stock === 0 ? 'text-accent-red' : product.stock < 10 ? 'text-accent-orange' : 'text-white'}>
                        {product.stock} unidades
                      </span>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-400">{product.sold}</td>
                    <td className="py-4 px-4">
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                        product.status === 'Disponible' ? 'bg-accent-green/20 text-accent-green' :
                        product.status === 'Stock Bajo' ? 'bg-accent-orange/20 text-accent-orange' :
                        'bg-accent-red/20 text-accent-red'
                      }`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-accent-blue hover:bg-dark-bg rounded transition">✏️</button>
                        <button className="p-2 text-accent-red hover:bg-dark-bg rounded transition">🗑️</button>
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
