export interface DropdownContext {
  open: boolean
  close: () => void
  triggerEl: HTMLElement | null
  setTriggerEl: (el: HTMLElement | null) => void
  activeIndex: number
  setActiveIndex: (index: number) => void
  itemCount: number
  registerItem: () => number
  unregisterItem: (index: number) => void
}

export const DROPDOWN_KEY = Symbol('swiss-dropdown')
