import type { Meta, StoryObj } from '@storybook/react'
import { Input } from '../components/Input'
import { useState } from 'react'
import type { InputProps } from '../components/Input'

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Input>

// Wrapper component для controlled state
const InputWrapper = (args: InputProps) => {
  const [value, setValue] = useState(args.value || '')
  return <Input {...args} value={value} onChange={setValue} />
}

export const Text: Story = {
  render: InputWrapper,
  args: {
    type: 'text',
    placeholder: 'Enter text...',
  },
}

export const Password: Story = {
  render: InputWrapper,
  args: {
    type: 'password',
    placeholder: 'Enter password...',
  },
}

export const PasswordWithToggle: Story = {
  render: InputWrapper,
  args: {
    type: 'password',
    placeholder: 'Password with toggle',
    value: 'secretpassword',
  },
}

export const Number: Story = {
  render: InputWrapper,
  args: {
    type: 'number',
    placeholder: 'Enter number...',
  },
}

export const Email: Story = {
  render: InputWrapper,
  args: {
    type: 'email',
    placeholder: 'Enter email...',
  },
}

export const WithClearButton: Story = {
  render: InputWrapper,
  args: {
    type: 'text',
    placeholder: 'Type to see clear button...',
    clearable: true,
  },
}

export const PasswordWithClearButton: Story = {
  render: InputWrapper,
  args: {
    type: 'password',
    placeholder: 'Password with clear',
    clearable: true,
    value: 'password123',
  },
}

export const WithError: Story = {
  render: InputWrapper,
  args: {
    type: 'text',
    placeholder: 'Enter text...',
    error: true,
    errorMessage: 'This field is required',
    value: '',
  },
}

export const Disabled: Story = {
  render: InputWrapper,
  args: {
    type: 'text',
    placeholder: 'Disabled input',
    disabled: true,
    value: 'Cannot edit this',
  },
}

export const DisabledWithValue: Story = {
  render: InputWrapper,
  args: {
    type: 'password',
    disabled: true,
    value: 'password123',
    clearable: true,
  },
}
