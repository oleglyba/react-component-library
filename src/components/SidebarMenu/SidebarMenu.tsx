import React, { useEffect } from 'react'
import type { SidebarMenuProps } from './SidebarMenu.types'
import { MenuItem } from './components/MenuItem'
import { MenuItemNested } from './components/MenuItemNested'
import { Backdrop } from './components/Backdrop'
import styles from './SidebarMenu.module.css'

export const SidebarMenu: React.FC<SidebarMenuProps> = ({
  items,
  isOpen,
  onClose,
  title = 'Menu',
}) => {
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const renderMenuItem = (item: (typeof items)[0]) => {
    if (item.children && item.children.length > 0) {
      return <MenuItemNested key={item.id} item={item} level={0} />
    }
    return <MenuItem key={item.id} item={item} level={0} />
  }

  return (
    <>
      <Backdrop onClick={onClose} isVisible={isOpen} />

      <aside
        className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}
        aria-hidden={!isOpen}
      >
        <div className={styles.sidebarHeader}>
          <h2 className={styles.sidebarTitle}>{title}</h2>
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M18 6L6 18M6 6L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <nav className={styles.sidebarContent}>
          {items.map(item => renderMenuItem(item))}
        </nav>
      </aside>
    </>
  )
}
