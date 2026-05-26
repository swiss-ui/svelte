const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), details > summary'

function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => !el.hasAttribute('hidden') && !el.closest('[hidden]'),
  )
}

export function focusTrap(node: HTMLElement, active: boolean = true) {
  let isActive = active

  function handleKeydown(event: KeyboardEvent) {
    if (!isActive || event.key !== 'Tab') return

    const focusable = getFocusable(node)
    if (!focusable.length) return

    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    if (event.shiftKey) {
      if (document.activeElement === first) {
        event.preventDefault()
        last.focus()
      }
    } else {
      if (document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
  }

  function activate() {
    const focusable = getFocusable(node)
    if (focusable.length) {
      focusable[0].focus()
    }
  }

  if (isActive) activate()
  node.addEventListener('keydown', handleKeydown)

  return {
    update(newActive: boolean) {
      isActive = newActive
      if (isActive) activate()
    },
    destroy() {
      node.removeEventListener('keydown', handleKeydown)
    },
  }
}
