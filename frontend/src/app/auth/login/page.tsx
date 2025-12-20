'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLogin } from '@/lib/hooks/useLogin'
import { AuthLayout } from '@/components/auth/AuthLayout'
import { AuthHeader } from '@/components/auth/AuthHeader'
import { FormInput } from '@/components/ui/FormInput'
import { ErrorAlert } from '@/components/ui/ErrorAlert'
import { LoadingButton } from '@/components/ui/LoadingButton'

export default function LoginPage() {
  const { login, loading, error } = useLogin()
  const [credentials, setCredentials] = useState({ email: '', password: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await login(credentials)
  }

  return (
    <AuthLayout>
      <AuthHeader 
        title="Iniciar Sesión" 
        subtitle="Accede a tu cuenta para gestionar tu gimnasio"
      />

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <ErrorAlert message={error} />

        <div className="space-y-4">
          <FormInput
            id="email"
            label="Correo Electrónico"
            type="email"
            placeholder="admin@gym.com"
            required
            value={credentials.email}
            onChange={(value) => setCredentials({ ...credentials, email: value })}
            autoComplete="email"
          />

          <FormInput
            id="password"
            label="Contraseña"
            type="password"
            placeholder="••••••••"
            required
            value={credentials.password}
            onChange={(value) => setCredentials({ ...credentials, password: value })}
            autoComplete="current-password"
          />
        </div>

        <div className="flex items-center justify-end">
          <Link
            href="/auth/forgot-password"
            className="text-sm font-medium text-blue-600 hover:text-blue-500 transition"
          >
            ¿Olvidaste tu contraseña?
          </Link>
        </div>

        <LoadingButton loading={loading} loadingText="Iniciando sesión...">
          Iniciar Sesión
        </LoadingButton>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            ¿No tienes una cuenta?{' '}
            <Link
              href="/auth/register"
              className="font-medium text-blue-600 hover:text-blue-500 transition"
            >
              Registra tu gimnasio aquí
            </Link>
          </p>
        </div>
      </form>

      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-xs font-semibold text-yellow-800 mb-2">🔧 Credenciales de prueba:</p>
        <div className="text-xs text-yellow-700 space-y-1">
          <p><strong>Admin:</strong> admin@gym.com / password123</p>
          <p><strong>Staff:</strong> staff@gym.com / password123</p>
          <p><strong>Member:</strong> member@gym.com / password123</p>
        </div>
      </div>
    </AuthLayout>
  )
}
