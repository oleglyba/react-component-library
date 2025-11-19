import { useState, useCallback } from 'react'
import type { ToastProps, ToastType } from '../Toast.types'

export const useToast = () => {
  const [toasts, setToasts] = useState<ToastProps[]>([])

  const addToast = useCallback(
    (type: ToastType, message: string, duration: number = 3000) => {
      const id = `toast-${Date.now()}-${Math.random()}`
      const newToast: ToastProps = {
        id,
        type,
        message,
        duration,
        onClose: removeToast,
      }

      setToasts(prev => [...prev, newToast])

      if (duration > 0) {
        setTimeout(() => {
          removeToast(id)
        }, duration)
      }
    },
    []
  )

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }, [])

  return {
    toasts,
    addToast,
    removeToast,
  }
}
