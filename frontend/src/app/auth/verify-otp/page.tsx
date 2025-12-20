'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useOtpVerification } from '@/lib/hooks/useOtpVerification'
import { AuthLayout } from '@/components/auth/AuthLayout'
import { AuthHeader } from '@/components/auth/AuthHeader'
import { OtpInput } from '@/components/auth/OtpInput'
import { ErrorAlert } from '@/components/ui/ErrorAlert'
import { LoadingButton } from '@/components/ui/LoadingButton'
import { formatTime } from '@/lib/utils/timeFormatter'

function VerifyOtpContent() {
  const searchParams = useSearchParams()
  const email = searchParams.get('email')
  
  const { otp, setOtp, loading, error, timeLeft, verifyOtp, resendOtp } = useOtpVerification(email)

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto-focus siguiente input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`)
      nextInput?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`)
      prevInput?.focus()
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await verifyOtp()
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
          title="Verificación en 2 Pasos"
          subtitle={`Hemos enviado un código de 6 dígitos a ${email}`}
          showLogo={false}
        />
      </div>

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <ErrorAlert message={error} />

        <OtpInput 
          otp={otp}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />

        <div className="text-center">
          <p className="text-sm text-gray-600">
            Código expira en:{' '}
            <span className={`font-semibold ${timeLeft < 60 ? 'text-red-600' : 'text-blue-600'}`}>
              {formatTime(timeLeft)}
            </span>
          </p>
        </div>

        <LoadingButton loading={loading} loadingText="Verificando...">
          Verificar Código
        </LoadingButton>

        <div className="text-center">
          <button
            type="button"
            onClick={resendOtp}
            disabled={timeLeft > 0}
            className="text-sm font-medium text-blue-600 hover:text-blue-500 disabled:text-gray-400 disabled:cursor-not-allowed transition"
          >
            {timeLeft > 0 ? 'Espera para reenviar' : 'Reenviar código'}
          </button>
        </div>

        <div className="text-center">
          <Link
            href="/auth/login"
            className="text-sm text-gray-600 hover:text-gray-900 transition"
          >
            ← Volver al inicio de sesión
          </Link>
        </div>
      </form>

      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-xs font-semibold text-yellow-800 mb-1">🔧 Código de prueba:</p>
        <p className="text-2xl font-mono font-bold text-yellow-700 text-center">123456</p>
      </div>
    </AuthLayout>
  )
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <VerifyOtpContent />
    </Suspense>
  )
}
