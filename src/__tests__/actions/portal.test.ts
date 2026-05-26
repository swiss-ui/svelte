import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { portal } from '../../lib/actions/portal.js'

describe('portal', () => {
  let node: HTMLDivElement

  beforeEach(() => {
    node = document.createElement('div')
    node.textContent = 'portal content'
  })

  afterEach(() => {
    if (node.parentNode) {
      node.parentNode.removeChild(node)
    }
  })

  it('appends node to body by default', () => {
    portal(node)
    expect(document.body.contains(node)).toBe(true)
  })

  it('appends node to a specified selector', () => {
    const target = document.createElement('div')
    target.id = 'portal-target'
    document.body.appendChild(target)

    portal(node, '#portal-target')
    expect(target.contains(node)).toBe(true)

    document.body.removeChild(target)
  })

  it('appends node to a specified element', () => {
    const target = document.createElement('div')
    document.body.appendChild(target)

    portal(node, target)
    expect(target.contains(node)).toBe(true)

    document.body.removeChild(target)
  })

  it('removes node from DOM on destroy', () => {
    const action = portal(node)
    expect(document.body.contains(node)).toBe(true)
    action.destroy()
    expect(document.body.contains(node)).toBe(false)
  })

  it('moves node on update', () => {
    const target1 = document.createElement('div')
    const target2 = document.createElement('div')
    document.body.appendChild(target1)
    document.body.appendChild(target2)

    const action = portal(node, target1)
    expect(target1.contains(node)).toBe(true)

    action.update(target2)
    expect(target1.contains(node)).toBe(false)
    expect(target2.contains(node)).toBe(true)

    action.destroy()
    document.body.removeChild(target1)
    document.body.removeChild(target2)
  })
})
