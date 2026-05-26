import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { clickOutside } from '../../lib/actions/clickOutside.js'

describe('clickOutside', () => {
  let container: HTMLDivElement
  let outside: HTMLDivElement

  beforeEach(() => {
    container = document.createElement('div')
    outside = document.createElement('div')
    document.body.appendChild(container)
    document.body.appendChild(outside)
  })

  afterEach(() => {
    document.body.removeChild(container)
    document.body.removeChild(outside)
  })

  it('calls handler when clicking outside', () => {
    const handler = vi.fn()
    clickOutside(container, handler)

    outside.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))
    expect(handler).toHaveBeenCalledOnce()
  })

  it('does not call handler when clicking inside', () => {
    const handler = vi.fn()
    clickOutside(container, handler)

    container.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))
    expect(handler).not.toHaveBeenCalled()
  })

  it('updates handler on update', () => {
    const handler1 = vi.fn()
    const handler2 = vi.fn()
    const action = clickOutside(container, handler1)

    action.update(handler2)
    outside.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))

    expect(handler1).not.toHaveBeenCalled()
    expect(handler2).toHaveBeenCalledOnce()
  })

  it('stops calling handler after destroy', () => {
    const handler = vi.fn()
    const action = clickOutside(container, handler)
    action.destroy()

    outside.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))
    expect(handler).not.toHaveBeenCalled()
  })
})
