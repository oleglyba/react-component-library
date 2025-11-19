import type { Meta, StoryObj } from '@storybook/react'
import { SidebarMenu } from '../components/SidebarMenu'
import type { MenuItem } from '../components/SidebarMenu'
import { useState } from 'react'

const meta: Meta<typeof SidebarMenu> = {
  title: 'Components/SidebarMenu',
  component: SidebarMenu,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof SidebarMenu>

// Icons
const HomeIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const UserIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
  </svg>
)

const SettingsIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
    <path
      d="M12 1v6m0 6v6m9-9h-6M8 12H2m15.364 6.364l-4.243-4.243m0-6.364l4.243-4.243M6.343 6.343l4.243 4.243m0 6.364L6.343 21.12"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
)

const FolderIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const FileIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <polyline
      points="13 2 13 9 20 9"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

// Demo component
const SidebarDemo = ({
  items,
  title,
}: {
  items: MenuItem[]
  title?: string
}) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div style={{ minHeight: '100vh', padding: '40px', background: '#f9fafb' }}>
      <button
        onClick={() => setIsOpen(true)}
        style={{
          padding: '12px 24px',
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontWeight: '500',
          fontSize: '15px',
        }}
      >
        Open Sidebar Menu
      </button>

      <SidebarMenu
        items={items}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={title}
      />
    </div>
  )
}

// Simple menu (1 level)
const simpleMenuItems: MenuItem[] = [
  {
    id: '1',
    label: 'Home',
    icon: HomeIcon,
    onClick: () => console.log('Home clicked'),
  },
  {
    id: '2',
    label: 'Profile',
    icon: UserIcon,
    onClick: () => console.log('Profile clicked'),
  },
  {
    id: '3',
    label: 'Settings',
    icon: SettingsIcon,
    onClick: () => console.log('Settings clicked'),
  },
]

// Nested menu (2 levels)
const nestedMenuItems: MenuItem[] = [
  {
    id: '1',
    label: 'Home',
    icon: HomeIcon,
    onClick: () => console.log('Home clicked'),
  },
  {
    id: '2',
    label: 'Projects',
    icon: FolderIcon,
    children: [
      {
        id: '2-1',
        label: 'Project Alpha',
        icon: FileIcon,
        onClick: () => console.log('Project Alpha clicked'),
      },
      {
        id: '2-2',
        label: 'Project Beta',
        icon: FileIcon,
        onClick: () => console.log('Project Beta clicked'),
      },
      {
        id: '2-3',
        label: 'Project Gamma',
        icon: FileIcon,
        onClick: () => console.log('Project Gamma clicked'),
      },
    ],
  },
  {
    id: '3',
    label: 'Settings',
    icon: SettingsIcon,
    children: [
      {
        id: '3-1',
        label: 'General',
        onClick: () => console.log('General clicked'),
      },
      {
        id: '3-2',
        label: 'Security',
        onClick: () => console.log('Security clicked'),
      },
      {
        id: '3-3',
        label: 'Notifications',
        onClick: () => console.log('Notifications clicked'),
      },
    ],
  },
]

// Deep nested menu (3 levels)
const deepNestedMenuItems: MenuItem[] = [
  {
    id: '1',
    label: 'Home',
    icon: HomeIcon,
    onClick: () => console.log('Home clicked'),
  },
  {
    id: '2',
    label: 'Projects',
    icon: FolderIcon,
    children: [
      {
        id: '2-1',
        label: 'Frontend',
        icon: FolderIcon,
        children: [
          {
            id: '2-1-1',
            label: 'React App',
            icon: FileIcon,
            onClick: () => console.log('React App clicked'),
          },
          {
            id: '2-1-2',
            label: 'Vue App',
            icon: FileIcon,
            onClick: () => console.log('Vue App clicked'),
          },
        ],
      },
      {
        id: '2-2',
        label: 'Backend',
        icon: FolderIcon,
        children: [
          {
            id: '2-2-1',
            label: 'Node API',
            icon: FileIcon,
            onClick: () => console.log('Node API clicked'),
          },
          {
            id: '2-2-2',
            label: 'Python API',
            icon: FileIcon,
            onClick: () => console.log('Python API clicked'),
          },
        ],
      },
    ],
  },
  {
    id: '3',
    label: 'Settings',
    icon: SettingsIcon,
    onClick: () => console.log('Settings clicked'),
  },
]

export const Simple: Story = {
  render: () => <SidebarDemo items={simpleMenuItems} title="Navigation" />,
}

export const Nested: Story = {
  render: () => <SidebarDemo items={nestedMenuItems} title="Menu" />,
}

export const DeepNested: Story = {
  render: () => (
    <SidebarDemo items={deepNestedMenuItems} title="Project Explorer" />
  ),
}

export const WithoutIcons: Story = {
  render: () => (
    <SidebarDemo
      items={[
        { id: '1', label: 'Dashboard', onClick: () => {} },
        { id: '2', label: 'Analytics', onClick: () => {} },
        { id: '3', label: 'Reports', onClick: () => {} },
      ]}
      title="Simple Menu"
    />
  ),
}
