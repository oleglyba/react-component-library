import { useState, useCallback } from 'react'
import type { ToastProps, ToastType } from '../Toast.types'

export const useToast = () => {
  const [toasts, setToasts] = useState<ToastProps[]>([])

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }, [])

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
    [removeToast]
  )

  return {
    toasts,
    addToast,
    removeToast,
  }
}
