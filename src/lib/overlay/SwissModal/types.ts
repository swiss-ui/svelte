export interface ModalContext {
  open: boolean
  close: () => void
  titleId: string
  descId: string
}

export const MODAL_KEY = Symbol('swiss-modal')
