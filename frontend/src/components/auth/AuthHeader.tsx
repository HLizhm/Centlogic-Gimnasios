interface AuthHeaderProps {
  title: string
  subtitle?: string
  showLogo?: boolean
}

export function AuthHeader({ title, subtitle, showLogo = true }: AuthHeaderProps) {
  return (
    <div className="text-center">
      {showLogo && (
        <h1 className="text-3xl font-bold text-gray-900">🏋️‍♂️ Centlogic GYM</h1>
      )}
      <h2 className="mt-4 text-2xl font-semibold text-gray-800">{title}</h2>
      {subtitle && (
        <p className="mt-2 text-sm text-gray-600">{subtitle}</p>
      )}
    </div>
  )
}
