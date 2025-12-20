'use client'

import { useState, Suspense } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { usePasswordRecovery } from '@/lib/hooks/usePasswordRecovery'
import { AuthLayout } from '@/components/auth/AuthLayout'
import { AuthHeader } from '@/components/auth/AuthHeader'
import { FormInput } from '@/components/ui/FormInput'
import { LoadingButton } from '@/components/ui/LoadingButton'

function ForgotPasswordContent() {
  const router = useRouter()
  const { sendRecoveryEmail, loading, sent } = usePasswordRecovery()
  const [email, setEmail] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await sendRecoveryEmail(email)
  }

  if (sent) {
    return (
      <AuthLayout>
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
            <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="mt-6 text-2xl font-semibold text-gray-800">¡Correo Enviado!</h2>
          <p className="mt-2 text-gray-600">
            Hemos enviado un código de recuperación a<br />
            <span className="font-medium text-gray-900">{email}</span>
          </p>
        </div>

        <div className="mt-8 space-y-4">
          <LoadingButton
            type="button"
            loading={false}
            onClick={() => router.push(`/auth/reset-password?email=${email}`)}
          >
            Ingresar código de recuperación
          </LoadingButton>

          <div className="text-center">
            <Link href="/auth/login" className="text-sm text-gray-600 hover:text-gray-900">
              ← Volver al inicio de sesión
            </Link>
          </div>
        </div>

        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-xs font-semibold text-yellow-800 mb-1">🔧 Código de prueba:</p>
          <p className="text-2xl font-mono font-bold text-yellow-700 text-center">987654</p>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <div className="text-center">
        <div className="mx-auto h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center">
          <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
          </svg>
        </div>
        <AuthHeader 
          title="¿Olvidaste tu contraseña?"
          subtitle="No te preocupes, te enviaremos un código para recuperarla"
          showLogo={false}
        />
      </div>

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <FormInput
          id="email"
          label="Correo Electrónico"
          type="email"
          placeholder="tu@email.com"
          required
          value={email}
          onChange={setEmail}
          autoComplete="email"
        />

        <LoadingButton loading={loading} loadingText="Enviando...">
          Enviar código de recuperación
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

export default function ForgotPasswordPage() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <ForgotPasswordContent />
    </Suspense>
  )
}
