import { useState } from 'react'
import { useRouter } from 'next/navigation'

export function usePasswordRecovery() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const sendRecoveryEmail = async (email: string) => {
    setLoading(true)

    try {
      // Simulación de envío
      await new Promise(resolve => setTimeout(resolve, 1000))
      setSent(true)
    } catch (err) {
      console.error('Error al enviar email de recuperación', err)
    } finally {
      setLoading(false)
    }
  }

  return { sendRecoveryEmail, loading, sent }
}

export function usePasswordReset() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const resetPassword = async (otp: string, newPassword: string, confirmPassword: string) => {
    setError('')
    setLoading(true)

    try {
      if (newPassword !== confirmPassword) {
        throw new Error('Las contraseñas no coinciden')
      }

      if (newPassword.length < 8) {
        throw new Error('La contraseña debe tener al menos 8 caracteres')
      }

      // Simulación
      await new Promise(resolve => setTimeout(resolve, 1000))

      router.push('/auth/login?reset=success')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al restablecer contraseña')
    } finally {
      setLoading(false)
    }
  }

  return { resetPassword, loading, error }
}
