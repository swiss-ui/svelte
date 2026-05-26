import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/svelte'
import SwissInput from '../../lib/controls/SwissInput/SwissInput.svelte'

describe('SwissInput', () => {
  it('renders an input element', () => {
    render(SwissInput)
    expect(screen.getByRole('textbox')).toBeTruthy()
  })

  it('applies size data attribute', () => {
    render(SwissInput, { props: { size: 'lg' } })
    expect(screen.getByRole('textbox').dataset.size).toBe('lg')
  })

  it('is disabled when disabled prop is true', () => {
    render(SwissInput, { props: { disabled: true } })
    expect(screen.getByRole('textbox')).toBeDisabled()
  })

  it('marks as invalid with aria-invalid', () => {
    render(SwissInput, { props: { invalid: true } })
    expect(screen.getByRole('textbox').getAttribute('aria-invalid')).toBe('true')
  })

  it('sets aria-describedby when provided', () => {
    render(SwissInput, { props: { describedBy: 'help-text' } })
    expect(screen.getByRole('textbox').getAttribute('aria-describedby')).toBe('help-text')
  })

  it('accepts user input', async () => {
    render(SwissInput)
    const input = screen.getByRole('textbox') as HTMLInputElement
    await fireEvent.input(input, { target: { value: 'hello' } })
    expect(input.value).toBe('hello')
  })
})
