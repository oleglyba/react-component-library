import React from 'react'
import type { BackdropProps } from '../SidebarMenu.types'
import styles from '../SidebarMenu.module.css'

export const Backdrop: React.FC<BackdropProps> = ({ onClick, isVisible }) => {
  return (
    <div
      className={`${styles.backdrop} ${isVisible ? styles.visible : ''}`}
      onClick={onClick}
      aria-hidden="true"
    />
  )
}
