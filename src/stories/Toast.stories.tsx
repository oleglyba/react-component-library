import type { Meta, StoryObj } from '@storybook/react'
import { ToastContainer, useToast } from '../components/Toast'

const meta: Meta<typeof ToastContainer> = {
  title: 'Components/Toast',
  component: ToastContainer,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof ToastContainer>

// Demo component with buttons
const ToastDemo = () => {
  const { toasts, addToast, removeToast } = useToast()

  return (
    <div style={{ padding: '40px' }}>
      <h2 style={{ marginBottom: '24px' }}>Toast Notifications Demo</h2>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <button
          onClick={() =>
            addToast('success', 'Operation completed successfully!')
          }
          style={{
            padding: '12px 24px',
            backgroundColor: '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '500',
          }}
        >
          Show Success
        </button>

        <button
          onClick={() =>
            addToast('error', 'An error occurred. Please try again.')
          }
          style={{
            padding: '12px 24px',
            backgroundColor: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '500',
          }}
        >
          Show Error
        </button>

        <button
          onClick={() =>
            addToast('warning', 'Warning: This action cannot be undone.')
          }
          style={{
            padding: '12px 24px',
            backgroundColor: '#f59e0b',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '500',
          }}
        >
          Show Warning
        </button>

        <button
          onClick={() =>
            addToast('info', 'New updates are available for download.')
          }
          style={{
            padding: '12px 24px',
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '500',
          }}
        >
          Show Info
        </button>

        <button
          onClick={() =>
            addToast(
              'success',
              'This is a longer message to demonstrate how the toast handles multiple lines of text content gracefully.',
              5000
            )
          }
          style={{
            padding: '12px 24px',
            backgroundColor: '#6b7280',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '500',
          }}
        >
          Long Message (5s)
        </button>

        <button
          onClick={() => {
            addToast('success', 'First notification')
            setTimeout(() => addToast('info', 'Second notification'), 500)
            setTimeout(() => addToast('warning', 'Third notification'), 1000)
          }}
          style={{
            padding: '12px 24px',
            backgroundColor: '#8b5cf6',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '500',
          }}
        >
          Multiple Toasts
        </button>
      </div>

      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  )
}

// Окремі компоненти для кожного story
const SuccessDemo = () => {
  const { toasts, addToast, removeToast } = useToast()
  return (
    <div style={{ padding: '40px' }}>
      <button
        onClick={() => addToast('success', 'Successfully saved!')}
        style={{
          padding: '12px 24px',
          backgroundColor: '#10b981',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
        }}
      >
        Trigger Success Toast
      </button>
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  )
}

const ErrorDemo = () => {
  const { toasts, addToast, removeToast } = useToast()
  return (
    <div style={{ padding: '40px' }}>
      <button
        onClick={() => addToast('error', 'Failed to save changes')}
        style={{
          padding: '12px 24px',
          backgroundColor: '#ef4444',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
        }}
      >
        Trigger Error Toast
      </button>
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  )
}

const WarningDemo = () => {
  const { toasts, addToast, removeToast } = useToast()
  return (
    <div style={{ padding: '40px' }}>
      <button
        onClick={() => addToast('warning', 'Please review your changes')}
        style={{
          padding: '12px 24px',
          backgroundColor: '#f59e0b',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
        }}
      >
        Trigger Warning Toast
      </button>
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  )
}

const InfoDemo = () => {
  const { toasts, addToast, removeToast } = useToast()
  return (
    <div style={{ padding: '40px' }}>
      <button
        onClick={() => addToast('info', 'New version available')}
        style={{
          padding: '12px 24px',
          backgroundColor: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
        }}
      >
        Trigger Info Toast
      </button>
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  )
}

export const Interactive: Story = {
  render: () => <ToastDemo />,
}

export const Success: Story = {
  render: () => <SuccessDemo />,
}

export const Error: Story = {
  render: () => <ErrorDemo />,
}

export const Warning: Story = {
  render: () => <WarningDemo />,
}

export const Info: Story = {
  render: () => <InfoDemo />,
}
