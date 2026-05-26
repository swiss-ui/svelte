import { describe, it, expect, beforeEach } from 'vitest'
import { focusTrap } from '../../lib/actions/focusTrap.js'

describe('focusTrap', () => {
  let container: HTMLDivElement

  beforeEach(() => {
    container = document.createElement('div')
    container.innerHTML = `
      <button id="first">First</button>
      <button id="second">Second</button>
      <button id="third">Third</button>
    `
    document.body.appendChild(container)
  })

  afterEach(() => {
    document.body.removeChild(container)
  })

  it('focuses first focusable element on activation', () => {
    focusTrap(container, true)
    expect(document.activeElement?.id).toBe('first')
  })

  it('does not focus on inactive trap', () => {
    const previousFocus = document.activeElement
    focusTrap(container, false)
    expect(document.activeElement).toBe(previousFocus)
  })

  it('wraps focus from last to first on Tab', () => {
    focusTrap(container, true)
    const third = container.querySelector<HTMLElement>('#third')!
    third.focus()

    const event = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true })
    container.dispatchEvent(event)
    expect(document.activeElement?.id).toBe('first')
  })

  it('wraps focus from first to last on Shift+Tab', () => {
    focusTrap(container, true)
    const first = container.querySelector<HTMLElement>('#first')!
    first.focus()

    const event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true })
    container.dispatchEvent(event)
    expect(document.activeElement?.id).toBe('third')
  })

  it('removes listener on destroy', () => {
    const action = focusTrap(container, true)
    action.destroy()
    const third = container.querySelector<HTMLElement>('#third')!
    third.focus()

    const event = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true })
    container.dispatchEvent(event)
    expect(document.activeElement?.id).toBe('third')
  })
})
