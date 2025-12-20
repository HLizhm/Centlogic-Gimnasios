import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const OTP_EXPIRY_TIME = 300 // 5 minutos en segundos

export function useOtpVerification(email: string | null) {
  const router = useRouter()
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [timeLeft, setTimeLeft] = useState(OTP_EXPIRY_TIME)

  useEffect(() => {
    if (!email) {
      router.push('/auth/login')
    }
  }, [email, router])

  useEffect(() => {
    if (timeLeft <= 0) return

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft])

  const verifyOtp = async () => {
    setError('')
    setLoading(true)

    try {
      const otpValue = otp.join('')

      if (otpValue.length !== 6) {
        throw new Error('Por favor ingresa el código completo')
      }

      // Simulación de verificación
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Redirigir según el rol del usuario
      redirectByRole(email)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al verificar OTP')
    } finally {
      setLoading(false)
    }
  }

  const resendOtp = () => {
    setOtp(['', '', '', '', '', ''])
    setTimeLeft(OTP_EXPIRY_TIME)
    setError('')
    // Simulación de reenvío
    console.log('Código OTP reenviado a:', email)
  }

  const redirectByRole = (userEmail: string | null) => {
    if (userEmail?.includes('admin')) {
      router.push('/admin/dashboard')
    } else if (userEmail?.includes('staff')) {
      router.push('/staff/dashboard')
    } else {
      router.push('/member/dashboard')
    }
  }

  return {
    otp,
    setOtp,
    loading,
    error,
    timeLeft,
    verifyOtp,
    resendOtp
  }
}
