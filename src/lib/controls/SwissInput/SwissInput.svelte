<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    value?: string
    size?: 'sm' | 'md' | 'lg'
    type?: string
    disabled?: boolean
    invalid?: boolean
    id?: string
    describedBy?: string
    placeholder?: string
    class?: string
    leftAddon?: Snippet
    rightAddon?: Snippet
    [key: string]: unknown
  }

  let {
    value = $bindable(''),
    size = 'md',
    type = 'text',
    disabled = false,
    invalid = false,
    id,
    describedBy,
    placeholder,
    class: className = '',
    leftAddon,
    rightAddon,
    ...rest
  }: Props = $props()
</script>

<div
  data-size={size}
  data-invalid={invalid || undefined}
  data-disabled={disabled || undefined}
  class={className || undefined}
>
  {#if leftAddon}
    <div data-slot="left-addon">
      {@render leftAddon()}
    </div>
  {/if}
  <input
    {id}
    {type}
    {disabled}
    {placeholder}
    bind:value
    aria-invalid={invalid || undefined}
    aria-describedby={describedBy}
    data-size={size}
    {...rest}
  />
  {#if rightAddon}
    <div data-slot="right-addon">
      {@render rightAddon()}
    </div>
  {/if}
</div>
