import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { escapeKey } from '../../lib/actions/escapeKey.js'

describe('escapeKey', () => {
  let node: HTMLDivElement

  beforeEach(() => {
    node = document.createElement('div')
    document.body.appendChild(node)
  })

  afterEach(() => {
    document.body.removeChild(node)
  })

  it('calls handler on Escape key', () => {
    const handler = vi.fn()
    escapeKey(node, handler)

    node.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    expect(handler).toHaveBeenCalledOnce()
  })

  it('does not call handler on other keys', () => {
    const handler = vi.fn()
    escapeKey(node, handler)

    node.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    expect(handler).not.toHaveBeenCalled()
  })

  it('updates handler on update', () => {
    const handler1 = vi.fn()
    const handler2 = vi.fn()
    const action = escapeKey(node, handler1)

    action.update(handler2)
    node.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))

    expect(handler1).not.toHaveBeenCalled()
    expect(handler2).toHaveBeenCalledOnce()
  })

  it('removes listener on destroy', () => {
    const handler = vi.fn()
    const action = escapeKey(node, handler)
    action.destroy()

    node.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    expect(handler).not.toHaveBeenCalled()
  })
})
