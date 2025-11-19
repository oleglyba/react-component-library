import React from 'react'
import type { InputProps } from './Input.types'
import { usePasswordToggle } from './hooks/usePasswordToggle'
import { useClearable } from './hooks/useClearable'
import { PasswordToggle } from './components/PasswordToggle'
import { ClearButton } from './components/ClearButton'
import styles from './Input.module.css'

export const Input: React.FC<InputProps> = ({
  type = 'text',
  clearable = false,
  value,
  onChange,
  placeholder,
  error = false,
  errorMessage,
  disabled = false,
  ...rest
}) => {
  const { isPasswordVisible, togglePasswordVisibility, inputType } =
    usePasswordToggle()
  const { handleClear, showClearButton } = useClearable(value, onChange)

  const isPasswordType = type === 'password'
  const finalInputType = isPasswordType ? inputType : type

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value)
  }

  const showButtons = (clearable && showClearButton) || isPasswordType

  return (
    <div className={styles.inputWrapper}>
      <div className={`${styles.inputContainer} ${error ? styles.error : ''}`}>
        <input
          type={finalInputType}
          value={value}
          onChange={handleInputChange}
          placeholder={placeholder}
          disabled={disabled}
          className={styles.input}
          {...rest}
        />

        {showButtons && (
          <div className={styles.buttonsContainer}>
            {clearable && showClearButton && !disabled && (
              <ClearButton onClear={handleClear} />
            )}

            {isPasswordType && (
              <PasswordToggle
                isVisible={isPasswordVisible}
                onToggle={togglePasswordVisibility}
                disabled={disabled}
              />
            )}
          </div>
        )}
      </div>

      {error && errorMessage && (
        <span className={styles.errorMessage}>{errorMessage}</span>
      )}
    </div>
  )
}
