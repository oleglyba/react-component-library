import React from 'react'

interface ClearButtonProps {
  onClear: () => void
  disabled?: boolean
}

export const ClearButton: React.FC<ClearButtonProps> = ({
  onClear,
  disabled = false,
}) => {
  return (
    <button
      type="button"
      onClick={onClear}
      disabled={disabled}
      className="clear-button"
      aria-label="Clear input"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    </button>
  )
}
