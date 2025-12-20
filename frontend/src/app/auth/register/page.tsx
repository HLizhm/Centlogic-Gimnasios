'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRegister } from '@/lib/hooks/useRegister'
import { AuthLayout } from '@/components/auth/AuthLayout'
import { AuthHeader } from '@/components/auth/AuthHeader'
import { FormInput } from '@/components/ui/FormInput'
import { ErrorAlert } from '@/components/ui/ErrorAlert'
import { LoadingButton } from '@/components/ui/LoadingButton'

export default function RegisterPage() {
  const { register, loading, error } = useRegister()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    birthDate: '',
    password: '',
    confirmPassword: '',
    gymName: '',
    gymAddress: '',
    gymPhone: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await register(formData)
  }

  return (
    <AuthLayout maxWidth="lg">
      <AuthHeader 
        title="Registra tu Gimnasio" 
        subtitle="Solo administradores de gimnasio pueden registrarse"
      />

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <ErrorAlert message={error} />

        {/* Datos Personales */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
            Datos del Administrador
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormInput
              id="fullName"
              label="Nombre Completo"
              placeholder="Juan Pérez"
              required
              value={formData.fullName}
              onChange={(value) => setFormData({ ...formData, fullName: value })}
            />

            <FormInput
              id="birthDate"
              label="Fecha de Nacimiento"
              type="date"
              required
              value={formData.birthDate}
              onChange={(value) => setFormData({ ...formData, birthDate: value })}
            />
          </div>

          <FormInput
            id="email"
            label="Correo Electrónico"
            type="email"
            placeholder="admin@gimnasio.com"
            required
            value={formData.email}
            onChange={(value) => setFormData({ ...formData, email: value })}
            autoComplete="email"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormInput
              id="password"
              label="Contraseña"
              type="password"
              placeholder="Mínimo 8 caracteres"
              required
              value={formData.password}
              onChange={(value) => setFormData({ ...formData, password: value })}
              autoComplete="new-password"
            />

            <FormInput
              id="confirmPassword"
              label="Confirmar Contraseña"
              type="password"
              placeholder="Repite la contraseña"
              required
              value={formData.confirmPassword}
              onChange={(value) => setFormData({ ...formData, confirmPassword: value })}
              autoComplete="new-password"
            />
          </div>
        </div>

        {/* Datos del Gimnasio */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
            Datos del Gimnasio
          </h3>

          <FormInput
            id="gymName"
            label="Nombre del Gimnasio"
            placeholder="Gym Central"
            required
            value={formData.gymName}
            onChange={(value) => setFormData({ ...formData, gymName: value })}
          />

          <FormInput
            id="gymAddress"
            label="Dirección"
            placeholder="Calle Principal #123, Colonia Centro"
            required
            value={formData.gymAddress}
            onChange={(value) => setFormData({ ...formData, gymAddress: value })}
          />

          <FormInput
            id="gymPhone"
            label="Teléfono"
            type="tel"
            placeholder="555-1234"
            required
            value={formData.gymPhone}
            onChange={(value) => setFormData({ ...formData, gymPhone: value })}
          />
        </div>

        <LoadingButton loading={loading} loadingText="Registrando...">
          Crear Cuenta
        </LoadingButton>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            ¿Ya tienes una cuenta?{' '}
            <Link
              href="/auth/login"
              className="font-medium text-blue-600 hover:text-blue-500 transition"
            >
              Inicia sesión aquí
            </Link>
          </p>
        </div>
      </form>
    </AuthLayout>
  )
}
