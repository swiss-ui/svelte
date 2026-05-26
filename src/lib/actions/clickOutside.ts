export function clickOutside(node: HTMLElement, handler: () => void) {
  let currentHandler = handler

  function handlePointerDown(event: PointerEvent) {
    if (!node.contains(event.target as Node)) {
      currentHandler()
    }
  }

  document.addEventListener('pointerdown', handlePointerDown, true)

  return {
    update(newHandler: () => void) {
      currentHandler = newHandler
    },
    destroy() {
      document.removeEventListener('pointerdown', handlePointerDown, true)
    },
  }
}
