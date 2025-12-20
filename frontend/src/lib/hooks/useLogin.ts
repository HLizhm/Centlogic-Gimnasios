import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface LoginCredentials {
  email: string
  password: string
}

export function useLogin() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const login = async (credentials: LoginCredentials) => {
    setError('')
    setLoading(true)

    try {
      // Validación básica
      if (!credentials.email || !credentials.password) {
        throw new Error('Por favor completa todos los campos')
      }

      // Simulación de llamada al backend
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Redirigir a OTP
      router.push(`/auth/verify-otp?email=${credentials.email}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al iniciar sesión')
    } finally {
      setLoading(false)
    }
  }

  return { login, loading, error }
}
