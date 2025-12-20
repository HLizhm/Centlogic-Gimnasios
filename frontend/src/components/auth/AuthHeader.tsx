interface AuthHeaderProps {
  title: string
  subtitle?: string
  showLogo?: boolean
}

export function AuthHeader({ title, subtitle, showLogo = true }: AuthHeaderProps) {
  return (
    <div className="text-center">
      {showLogo && (
        <div className="flex items-center justify-center space-x-2 mb-4">
          <span className="text-3xl">🏋️</span>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-accent-blue to-accent-purple bg-clip-text text-transparent">
            Centlogic GYM
          </h1>
        </div>
      )}
      <h2 className="mt-4 text-2xl font-semibold text-white">{title}</h2>
      {subtitle && (
        <p className="mt-2 text-sm text-gray-400">{subtitle}</p>
      )}
    </div>
  )
}
