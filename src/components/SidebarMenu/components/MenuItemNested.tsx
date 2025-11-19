import React, { useState } from 'react'
import type { MenuItemProps } from '../SidebarMenu.types'
import { MenuItem } from './MenuItem'
import styles from '../SidebarMenu.module.css'

export const MenuItemNested: React.FC<MenuItemProps> = ({
  item,
  level = 0,
}) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const hasChildren = item.children && item.children.length > 0

  const handleToggle = () => {
    if (hasChildren) {
      setIsExpanded(prev => !prev)
    }
    if (item.onClick) {
      item.onClick()
    }
  }

  const renderMenuItem = (childItem: typeof item, childLevel: number) => {
    if (childItem.children && childItem.children.length > 0) {
      return (
        <MenuItemNested
          key={childItem.id}
          item={childItem}
          level={childLevel}
        />
      )
    }
    return <MenuItem key={childItem.id} item={childItem} level={childLevel} />
  }

  return (
    <div className={styles.menuItemNested}>
      <button
        className={`${styles.menuItem} ${hasChildren ? styles.hasChildren : ''}`}
        onClick={handleToggle}
        style={{ paddingLeft: `${16 + level * 20}px` }}
      >
        {item.icon && <span className={styles.menuIcon}>{item.icon}</span>}
        <span className={styles.menuLabel}>{item.label}</span>
        {hasChildren && (
          <span
            className={`${styles.expandIcon} ${
              isExpanded ? styles.expanded : ''
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 9l6 6 6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        )}
      </button>

      {hasChildren && (
        <div
          className={`${styles.submenu} ${isExpanded ? styles.expanded : ''}`}
        >
          {item.children!.map(child => renderMenuItem(child, level + 1))}
        </div>
      )}
    </div>
  )
}
