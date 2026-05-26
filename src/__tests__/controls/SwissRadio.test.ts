import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/svelte'
import SwissRadio from '../../lib/controls/SwissRadio/SwissRadio.svelte'

describe('SwissRadio', () => {
  it('renders a radio input', () => {
    render(SwissRadio, { props: { value: 'a' } })
    expect(screen.getByRole('radio')).toBeTruthy()
  })

  it('is not checked by default (no group context)', () => {
    render(SwissRadio, { props: { value: 'a' } })
    expect(screen.getByRole('radio')).not.toBeChecked()
  })

  it('is disabled when disabled prop is true', () => {
    render(SwissRadio, { props: { value: 'a', disabled: true } })
    expect(screen.getByRole('radio')).toBeDisabled()
  })

  it('sets data-invalid on label when invalid prop is true', () => {
    const { container } = render(SwissRadio, { props: { value: 'a', invalid: true } })
    expect(container.querySelector('label')?.dataset.invalid).toBe('true')
  })
})
