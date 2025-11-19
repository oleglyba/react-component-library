import type { ReactNode } from 'react'

export interface MenuItem {
  id: string
  label: string
  icon?: ReactNode
  onClick?: () => void
  children?: MenuItem[]
}

export interface SidebarMenuProps {
  items: MenuItem[]
  isOpen: boolean
  onClose: () => void
  title?: string
}

export interface MenuItemProps {
  item: MenuItem
  level?: number
}

export interface BackdropProps {
  onClick: () => void
  isVisible: boolean
}
