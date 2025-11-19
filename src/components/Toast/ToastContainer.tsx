import React from 'react'
import { Toast } from './Toast'
import type { ToastContainerProps } from './Toast.types'
import styles from './Toast.module.css'

export const ToastContainer: React.FC<ToastContainerProps> = ({
  toasts,
  onClose,
}) => {
  if (toasts.length === 0) return null

  return (
    <div
      className={styles.toastContainer}
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map(toast => (
        <Toast key={toast.id} {...toast} onClose={onClose} />
      ))}
    </div>
  )
}
