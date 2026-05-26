export function portal(node: HTMLElement, target: string | HTMLElement = 'body') {
  let targetEl: HTMLElement | null = null

  function mount() {
    if (typeof target === 'string') {
      targetEl = document.querySelector(target)
    } else {
      targetEl = target
    }
    if (!targetEl) return
    targetEl.appendChild(node)
    node.hidden = false
  }

  function destroy() {
    if (node.parentNode) {
      node.parentNode.removeChild(node)
    }
  }

  mount()

  return {
    update(newTarget: string | HTMLElement) {
      destroy()
      target = newTarget
      mount()
    },
    destroy,
  }
}
