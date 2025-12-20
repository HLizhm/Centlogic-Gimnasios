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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4 py-12">
      <div className={`${widthClass} w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl`}>
        {children}
      </div>
    </div>
  )
}
