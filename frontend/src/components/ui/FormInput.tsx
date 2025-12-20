interface FormInputProps {
  id: string
  label: string
  type?: string
  placeholder?: string
  required?: boolean
  value: string
  onChange: (value: string) => void
  autoComplete?: string
}

export function FormInput({
  id,
  label,
  type = 'text',
  placeholder,
  required = false,
  value,
  onChange,
  autoComplete
}: FormInputProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-1">
        {label} {required && <span className="text-accent-red">*</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className="appearance-none relative block w-full px-4 py-3 bg-dark-bg border border-dark-border placeholder-gray-500 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-blue focus:border-transparent transition"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}
