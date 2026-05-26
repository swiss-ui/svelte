<script lang="ts">
  import { getContext } from 'svelte'
  import type { Snippet } from 'svelte'
  import { RADIO_GROUP_KEY } from './types.js'
  import type { RadioGroupContext } from './types.js'

  interface Props {
    value: string
    disabled?: boolean
    invalid?: boolean
    id?: string
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let {
    value,
    disabled = false,
    invalid = false,
    id,
    class: className = '',
    children,
    ...rest
  }: Props = $props()

  const group = getContext<RadioGroupContext | undefined>(RADIO_GROUP_KEY)

  const isDisabled = $derived(disabled || (group?.disabled ?? false))
  const isChecked = $derived(group ? group.value === value : false)

  function handleChange() {
    group?.onChange(value)
  }
</script>

<label
  data-disabled={isDisabled || undefined}
  data-invalid={invalid || undefined}
  data-checked={isChecked || undefined}
  class={className || undefined}
>
  <input
    {id}
    type="radio"
    name={group?.name}
    {value}
    checked={isChecked}
    disabled={isDisabled}
    onchange={handleChange}
    style="position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); border: 0;"
    {...rest}
  />
  <span aria-hidden="true" data-slot="indicator"></span>
  {#if children}
    <span data-slot="label">
      {@render children()}
    </span>
  {/if}
</label>
