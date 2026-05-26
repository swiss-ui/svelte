export function escapeKey(node: HTMLElement, handler: () => void) {
  let currentHandler = handler

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      event.stopPropagation()
      currentHandler()
    }
  }

  // Listen on the node itself so nested escape keys propagate correctly
  node.addEventListener('keydown', handleKeydown)

  return {
    update(newHandler: () => void) {
      currentHandler = newHandler
    },
    destroy() {
      node.removeEventListener('keydown', handleKeydown)
    },
  }
}
