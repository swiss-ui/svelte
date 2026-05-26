import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/svelte'
import SwissBadge from '../../lib/feedback/SwissBadge/SwissBadge.svelte'

describe('SwissBadge', () => {
  it('renders a span element', () => {
    const { container } = render(SwissBadge)
    expect(container.querySelector('span')).toBeTruthy()
  })

  it('applies variant data attribute', () => {
    const { container } = render(SwissBadge, { props: { variant: 'outline' } })
    expect(container.querySelector('span')?.dataset.variant).toBe('outline')
  })

  it('applies color data attribute', () => {
    const { container } = render(SwissBadge, { props: { color: 'blue' } })
    expect(container.querySelector('span')?.dataset.color).toBe('blue')
  })

  it('applies custom class', () => {
    const { container } = render(SwissBadge, { props: { class: 'my-badge' } })
    expect(container.querySelector('span')?.className).toContain('my-badge')
  })
})
