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
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}
