export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  type?: 'text' | 'password' | 'number' | 'email'
  clearable?: boolean
  value: string
  onChange: (value: string) => void
  placeholder?: string
  error?: boolean
  errorMessage?: string
  disabled?: boolean
}
