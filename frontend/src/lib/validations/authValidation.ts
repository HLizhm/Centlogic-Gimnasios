export class AuthValidation {
  static validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  static validatePassword(password: string): { valid: boolean; message?: string } {
    if (password.length < 8) {
      return { valid: false, message: 'La contraseña debe tener al menos 8 caracteres' }
    }
    return { valid: true }
  }

  static validateOtp(otp: string): boolean {
    return otp.length === 6 && /^\d+$/.test(otp)
  }

  static passwordsMatch(password: string, confirmPassword: string): boolean {
    return password === confirmPassword
  }
}
