import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/svelte'
import SwissSpinner from '../../lib/feedback/SwissSpinner/SwissSpinner.svelte'

describe('SwissSpinner', () => {
  it('renders an SVG element', () => {
    const { container } = render(SwissSpinner)
    expect(container.querySelector('svg')).toBeTruthy()
  })

  it('has role="status"', () => {
    const { container } = render(SwissSpinner)
    expect(container.querySelector('svg')?.getAttribute('role')).toBe('status')
  })

  it('has default aria-label "Loading"', () => {
    const { container } = render(SwissSpinner)
    expect(container.querySelector('svg')?.getAttribute('aria-label')).toBe('Loading')
  })

  it('uses custom aria-label', () => {
    const { container } = render(SwissSpinner, { props: { label: 'Processing' } })
    expect(container.querySelector('svg')?.getAttribute('aria-label')).toBe('Processing')
  })

  it('applies numeric size', () => {
    const { container } = render(SwissSpinner, { props: { size: 48 } })
    const svg = container.querySelector('svg')
    expect(svg?.getAttribute('width')).toBe('48')
    expect(svg?.getAttribute('height')).toBe('48')
  })
})
