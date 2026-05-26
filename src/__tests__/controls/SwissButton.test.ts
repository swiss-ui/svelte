import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/svelte'
import SwissButton from '../../lib/controls/SwissButton/SwissButton.svelte'

describe('SwissButton', () => {
  it('renders as a button by default', () => {
    render(SwissButton)
    expect(screen.getByRole('button')).toBeTruthy()
  })

  it('applies variant and size data attributes', () => {
    render(SwissButton, { props: { variant: 'outline', size: 'lg' } })
    const btn = screen.getByRole('button')
    expect(btn.dataset.variant).toBe('outline')
    expect(btn.dataset.size).toBe('lg')
  })

  it('is disabled when disabled prop is true', () => {
    render(SwissButton, { props: { disabled: true } })
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('is disabled when loading prop is true', () => {
    render(SwissButton, { props: { loading: true } })
    const btn = screen.getByRole('button')
    expect(btn).toBeDisabled()
    expect(btn.getAttribute('aria-busy')).toBe('true')
  })

  it('renders as an anchor when el is "a"', () => {
    render(SwissButton, { props: { el: 'a', href: '/test' } })
    expect(screen.getByRole('link')).toBeTruthy()
  })

  it('fires click event', async () => {
    const onclick = vi.fn()
    render(SwissButton, { props: { onclick } })
    await fireEvent.click(screen.getByRole('button'))
    expect(onclick).toHaveBeenCalledOnce()
  })

  it('applies custom class', () => {
    render(SwissButton, { props: { class: 'my-btn' } })
    expect(screen.getByRole('button').className).toContain('my-btn')
  })
})
