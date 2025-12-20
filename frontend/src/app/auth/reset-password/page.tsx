'use client'

import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { usePasswordReset } from '@/lib/hooks/usePasswordRecovery'
import { AuthLayout } from '@/components/auth/AuthLayout'
import { AuthHeader } from '@/components/auth/AuthHeader'
import { FormInput } from '@/components/ui/FormInput'
import { ErrorAlert } from '@/components/ui/ErrorAlert'
import { LoadingButton } from '@/components/ui/LoadingButton'

function ResetPasswordContent() {
  const searchParams = useSearchParams()
  const email = searchParams.get('email')
  
  const { resetPassword, loading, error } = usePasswordReset()
  const [formData, setFormData] = useState({
    otp: '',
    newPassword: '',
    confirmPassword: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await resetPassword(formData.otp, formData.newPassword, formData.confirmPassword)
  }

  return (
    <AuthLayout>
      <div className="text-center">
        <div className="mx-auto h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center">
          <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <AuthHeader 
          title="Restablecer Contraseña"
          subtitle={`Ingresa el código enviado a ${email}`}
          showLogo={false}
        />
      </div>

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <ErrorAlert message={error} />

        <div>
          <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-1">
            Código de Recuperación
          </label>
          <input
            id="otp"
            type="text"
            required
            maxLength={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition text-center text-2xl font-mono"
            placeholder="123456"
            value={formData.otp}
            onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
          />
        </div>

        <FormInput
          id="newPassword"
          label="Nueva Contraseña"
          type="password"
          placeholder="Mínimo 8 caracteres"
          required
          value={formData.newPassword}
          onChange={(value) => setFormData({ ...formData, newPassword: value })}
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

        <LoadingButton loading={loading} loadingText="Procesando...">
          Restablecer Contraseña
        </LoadingButton>

        <div className="text-center">
          <Link href="/auth/login" className="text-sm text-gray-600 hover:text-gray-900 transition">
            ← Volver al inicio de sesión
          </Link>
        </div>
      </form>
    </AuthLayout>
  )
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <ResetPasswordContent />
    </Suspense>
  )
}
