import React from 'react'
import type { MenuItemProps } from '../SidebarMenu.types'
import styles from '../SidebarMenu.module.css'

export const MenuItem: React.FC<MenuItemProps> = ({ item, level = 0 }) => {
  const handleClick = () => {
    if (item.onClick) {
      item.onClick()
    }
  }

  return (
    <button
      className={styles.menuItem}
      onClick={handleClick}
      style={{ paddingLeft: `${16 + level * 20}px` }}
    >
      {item.icon && <span className={styles.menuIcon}>{item.icon}</span>}
      <span className={styles.menuLabel}>{item.label}</span>
    </button>
  )
}
