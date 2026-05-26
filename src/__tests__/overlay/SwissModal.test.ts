import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/svelte'
import SwissModal from '../../lib/overlay/SwissModal/SwissModal.svelte'

describe('SwissModal', () => {
  it('does not render content when closed', () => {
    const { container } = render(SwissModal, { props: { open: false } })
    expect(container.querySelector('[data-modal-root]')).toBeNull()
  })

  it('renders content when open', () => {
    const { container } = render(SwissModal, { props: { open: true } })
    expect(container.querySelector('[data-modal-root]')).toBeTruthy()
  })

  it('hides modal when open prop changes to false via rerender', async () => {
    const { container, rerender } = render(SwissModal, { props: { open: true } })
    expect(container.querySelector('[data-modal-root]')).toBeTruthy()

    await rerender({ open: false })
    expect(container.querySelector('[data-modal-root]')).toBeNull()
  })

  it('shows modal when open prop changes to true via rerender', async () => {
    const { container, rerender } = render(SwissModal, { props: { open: false } })
    expect(container.querySelector('[data-modal-root]')).toBeNull()

    await rerender({ open: true })
    expect(container.querySelector('[data-modal-root]')).toBeTruthy()
  })
})
