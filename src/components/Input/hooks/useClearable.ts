export const useClearable = (
  value: string,
  onChange: (value: string) => void
) => {
  const handleClear = () => {
    onChange('')
  }

  const showClearButton = value.length > 0

  return {
    handleClear,
    showClearButton,
  }
}
