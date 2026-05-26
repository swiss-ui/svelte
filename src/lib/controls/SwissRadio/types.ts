export interface RadioGroupContext {
  name: string
  value: string | undefined
  disabled: boolean
  orientation: 'horizontal' | 'vertical'
  onChange: (value: string) => void
}

export const RADIO_GROUP_KEY = Symbol('swiss-radio-group')
