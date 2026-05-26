import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/svelte'
import SwissCheckbox from '../../lib/controls/SwissCheckbox/SwissCheckbox.svelte'

describe('SwissCheckbox', () => {
  it('renders a checkbox input', () => {
    render(SwissCheckbox)
    expect(screen.getByRole('checkbox')).toBeTruthy()
  })

  it('renders as unchecked by default', () => {
    render(SwissCheckbox)
    expect(screen.getByRole('checkbox')).not.toBeChecked()
  })

  it('renders as checked when checked prop is true', () => {
    render(SwissCheckbox, { props: { checked: true } })
    expect(screen.getByRole('checkbox')).toBeChecked()
  })

  it('is disabled when disabled prop is true', () => {
    render(SwissCheckbox, { props: { disabled: true } })
    expect(screen.getByRole('checkbox')).toBeDisabled()
  })

  it('sets aria-invalid when invalid prop is true', () => {
    render(SwissCheckbox, { props: { invalid: true } })
    expect(screen.getByRole('checkbox').getAttribute('aria-invalid')).toBe('true')
  })

  it('sets aria-checked to mixed when indeterminate', () => {
    render(SwissCheckbox, { props: { indeterminate: true } })
    expect(screen.getByRole('checkbox').getAttribute('aria-checked')).toBe('mixed')
  })

  it('toggles on click', async () => {
    render(SwissCheckbox)
    const checkbox = screen.getByRole('checkbox') as HTMLInputElement
    await fireEvent.click(checkbox)
    expect(checkbox.checked).toBe(true)
  })
})
