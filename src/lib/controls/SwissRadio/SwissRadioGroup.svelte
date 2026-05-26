<script lang="ts">
  import { setContext } from 'svelte'
  import type { Snippet } from 'svelte'
  import { RADIO_GROUP_KEY } from './types.js'
  import type { RadioGroupContext } from './types.js'

  interface Props {
    value?: string
    name?: string
    disabled?: boolean
    orientation?: 'horizontal' | 'vertical'
    class?: string
    children?: Snippet
    onchange?: (value: string) => void
    [key: string]: unknown
  }

  let {
    value = $bindable(undefined),
    name,
    disabled = false,
    orientation = 'vertical',
    class: className = '',
    children,
    onchange,
    ...rest
  }: Props = $props()

  const groupName = $derived(name ?? `radio-group-${Math.random().toString(36).slice(2, 9)}`)

  const context: RadioGroupContext = {
    get name() { return groupName },
    get value() { return value },
    get disabled() { return disabled },
    get orientation() { return orientation },
    onChange(newValue: string) {
      value = newValue
      onchange?.(newValue)
    },
  }

  setContext(RADIO_GROUP_KEY, context)
</script>

<div
  role="radiogroup"
  aria-orientation={orientation}
  data-orientation={orientation}
  data-disabled={disabled || undefined}
  class={className || undefined}
  {...rest}
>
  {@render children?.()}
</div>
