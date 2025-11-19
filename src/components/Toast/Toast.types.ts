export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface ToastProps {
  id: string
  type: ToastType
  message: string
  duration?: number
  onClose: (id: string) => void
}

export interface ToastContainerProps {
  toasts: ToastProps[]
  onClose: (id: string) => void
}
