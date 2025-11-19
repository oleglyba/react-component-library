# React Component Library

A modern, accessible React component library built with TypeScript, Storybook, and clean architecture principles.

## 🚀 Features

- **TypeScript** - Full type safety
- **Storybook** - Interactive component documentation
- **CSS Modules** - Scoped styling
- **Accessibility** - WCAG compliant components
- **Clean Architecture** - Single Responsibility Principle
- **Modern Design** - Beautiful, responsive UI

## 📦 Components

### Input

A versatile input component with multiple types, password visibility toggle, and clearable functionality.

**Features:**

- Multiple input types (text, password, number, email)
- Password visibility toggle with eye icon
- Clearable button (X icon)
- Error states with messages
- Disabled states
- Full keyboard navigation

**Usage:**

```tsx
import { Input } from './components/Input'

function MyForm() {
  const [value, setValue] = useState('')

  return (
    <Input
      type="text"
      value={value}
      onChange={setValue}
      placeholder="Enter text..."
      clearable
    />
  )
}
```

### Toast

Notification system with auto-dismiss and multiple variants.

**Features:**

- 4 types: success, error, warning, info
- Auto-dismiss with customizable duration
- Manual close button
- Smooth slide-in animation
- Stacked notifications
- Bottom-right positioning

**Usage:**

```tsx
import { ToastContainer, useToast } from './components/Toast'

function MyApp() {
  const { toasts, addToast, removeToast } = useToast()

  return (
    <>
      <button onClick={() => addToast('success', 'Saved successfully!')}>
        Save
      </button>
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>
  )
}
```

### SidebarMenu

Sliding sidebar with nested menu support and backdrop overlay.

**Features:**

- Slides in from the right
- Nested/accordion menu items (unlimited depth)
- Icon support
- Backdrop click to close
- Escape key to close
- Body scroll lock when open
- Smooth animations

**Usage:**

```tsx
import { SidebarMenu } from './components/SidebarMenu'

function MyApp() {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { id: '1', label: 'Home', icon: <HomeIcon /> },
    {
      id: '2',
      label: 'Projects',
      children: [
        { id: '2-1', label: 'Project A' },
        { id: '2-2', label: 'Project B' },
      ],
    },
  ]

  return (
    <SidebarMenu
      items={menuItems}
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
    />
  )
}
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm or yarn

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Run Storybook

```bash
npm run storybook
```

### Build for Production

```bash
npm run build
```

### Build Storybook

```bash
npm run build-storybook
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Input/
│   │   ├── Input.tsx
│   │   ├── Input.types.ts
│   │   ├── Input.module.css
│   │   ├── hooks/
│   │   │   ├── usePasswordToggle.ts
│   │   │   └── useClearable.ts
│   │   ├── components/
│   │   │   ├── PasswordToggle.tsx
│   │   │   └── ClearButton.tsx
│   │   └── index.ts
│   ├── Toast/
│   │   ├── Toast.tsx
│   │   ├── ToastContainer.tsx
│   │   ├── Toast.types.ts
│   │   ├── Toast.module.css
│   │   ├── hooks/
│   │   │   └── useToast.ts
│   │   └── index.ts
│   └── SidebarMenu/
│       ├── SidebarMenu.tsx
│       ├── SidebarMenu.types.ts
│       ├── SidebarMenu.module.css
│       ├── components/
│       │   ├── MenuItem.tsx
│       │   ├── MenuItemNested.tsx
│       │   └── Backdrop.tsx
│       └── index.ts
└── stories/
    ├── Input.stories.tsx
    ├── Toast.stories.tsx
    └── SidebarMenu.stories.tsx
```

## 🎨 Design Principles

### Single Responsibility Principle (SRP)

Each component, hook, and utility has a single, well-defined purpose:

- **Hooks** manage state and logic
- **Components** handle presentation
- **Sub-components** handle specific UI elements

### Component Composition

Complex components are built from smaller, reusable pieces:

- Input = Input field + PasswordToggle + ClearButton
- Toast = Toast items managed by ToastContainer
- SidebarMenu = Backdrop + MenuItem + MenuItemNested (recursive)

## 🧪 Code Quality

- **TypeScript** - Strict type checking
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **CSS Modules** - Scoped styling, no conflicts

## 📸 Screenshots

### Input Component

![img_3.png](screenshots/img_3.png)
![img_4.png](screenshots/img_4.png)
![img_8.png](screenshots/img_8.png)
![img_10.png](screenshots/img_10.png)

### Toast Component

![img_12.png](screenshots/img_12.png)
![img_16.png](screenshots/img_16.png)
![img_17.png](screenshots/img_17.png)

### SidebarMenu Component

![img_18.png](screenshots/img_18.png)
![img_19.png](screenshots/img_19.png)
![img_20.png](screenshots/img_20.png)

## Author

Lyba Oleh
