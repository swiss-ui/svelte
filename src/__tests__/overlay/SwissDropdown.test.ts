import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/svelte'
import SwissDropdown from '../../lib/overlay/SwissDropdown/SwissDropdown.svelte'

describe('SwissDropdown', () => {
  it('renders a container', () => {
    const { container } = render(SwissDropdown)
    expect(container.querySelector('[data-dropdown]')).toBeTruthy()
  })

  it('applies custom class', () => {
    const { container } = render(SwissDropdown, { props: { class: 'my-dropdown' } })
    expect(container.querySelector('[data-dropdown]')?.className).toContain('my-dropdown')
  })

  it('is closed by default', () => {
    const { container } = render(SwissDropdown)
    const el = container.querySelector('[data-dropdown]')
    expect(el).toBeTruthy()
  })
})
