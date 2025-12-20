import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface RegisterData {
  fullName: string
  email: string
  birthDate: string
  password: string
  confirmPassword: string
  gymName: string
  gymAddress: string
  gymPhone: string
}

export function useRegister() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const register = async (data: RegisterData) => {
    setError('')
    setLoading(true)

    try {
      // Validaciones
      if (data.password !== data.confirmPassword) {
        throw new Error('Las contraseñas no coinciden')
      }

      if (data.password.length < 8) {
        throw new Error('La contraseña debe tener al menos 8 caracteres')
      }

      // Simulación de registro
      await new Promise(resolve => setTimeout(resolve, 1500))

      router.push('/auth/login?registered=true')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al registrarse')
    } finally {
      setLoading(false)
    }
  }

  return { register, loading, error }
}
