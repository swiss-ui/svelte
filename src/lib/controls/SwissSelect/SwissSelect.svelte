<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    value?: string
    size?: 'sm' | 'md' | 'lg'
    disabled?: boolean
    invalid?: boolean
    id?: string
    describedBy?: string
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let {
    value = $bindable(''),
    size = 'md',
    disabled = false,
    invalid = false,
    id,
    describedBy,
    class: className = '',
    children,
    ...rest
  }: Props = $props()
</script>

<select
  {id}
  {disabled}
  bind:value
  aria-invalid={invalid || undefined}
  aria-describedby={describedBy}
  data-size={size}
  data-invalid={invalid || undefined}
  class={className || undefined}
  {...rest}
>
  {@render children?.()}
</select>
