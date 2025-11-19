import { useState } from 'react'

export const usePasswordToggle = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(prev => !prev)
  }

  const inputType = isPasswordVisible ? 'text' : 'password'

  return {
    isPasswordVisible,
    togglePasswordVisibility,
    inputType,
  }
}
