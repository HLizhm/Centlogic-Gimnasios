interface AuthLayoutProps {
  children: React.ReactNode
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl'
}

export function AuthLayout({ children, maxWidth = 'md' }: AuthLayoutProps) {
  const widthClass = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl'
  }[maxWidth]

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-bg px-4 py-12">
      <div className={`${widthClass} w-full space-y-8 bg-dark-card border border-dark-border p-8 rounded-2xl shadow-2xl`}>
        {children}
      </div>
    </div>
  )
}
