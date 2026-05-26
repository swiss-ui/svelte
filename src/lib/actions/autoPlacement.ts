export type Placement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'right'

export interface AutoPlacementOptions {
  trigger: HTMLElement | null
  placement?: Placement
  offset?: number
}

export function autoPlacement(node: HTMLElement, options: AutoPlacementOptions) {
  let currentOptions = options

  function reposition() {
    const { trigger, placement = 'bottom', offset = 8 } = currentOptions
    if (!trigger) return

    const triggerRect = trigger.getBoundingClientRect()
    const nodeRect = node.getBoundingClientRect()
    const scrollX = window.scrollX
    const scrollY = window.scrollY

    let top = 0
    let left = 0

    switch (placement) {
      case 'bottom':
        top = triggerRect.bottom + offset + scrollY
        left = triggerRect.left + (triggerRect.width - nodeRect.width) / 2 + scrollX
        break
      case 'bottom-start':
        top = triggerRect.bottom + offset + scrollY
        left = triggerRect.left + scrollX
        break
      case 'bottom-end':
        top = triggerRect.bottom + offset + scrollY
        left = triggerRect.right - nodeRect.width + scrollX
        break
      case 'top':
        top = triggerRect.top - nodeRect.height - offset + scrollY
        left = triggerRect.left + (triggerRect.width - nodeRect.width) / 2 + scrollX
        break
      case 'top-start':
        top = triggerRect.top - nodeRect.height - offset + scrollY
        left = triggerRect.left + scrollX
        break
      case 'top-end':
        top = triggerRect.top - nodeRect.height - offset + scrollY
        left = triggerRect.right - nodeRect.width + scrollX
        break
      case 'left':
        top = triggerRect.top + (triggerRect.height - nodeRect.height) / 2 + scrollY
        left = triggerRect.left - nodeRect.width - offset + scrollX
        break
      case 'right':
        top = triggerRect.top + (triggerRect.height - nodeRect.height) / 2 + scrollY
        left = triggerRect.right + offset + scrollX
        break
    }

    node.style.position = 'absolute'
    node.style.top = `${top}px`
    node.style.left = `${left}px`
  }

  reposition()

  return {
    update(newOptions: AutoPlacementOptions) {
      currentOptions = newOptions
      reposition()
    },
    destroy() {},
  }
}
