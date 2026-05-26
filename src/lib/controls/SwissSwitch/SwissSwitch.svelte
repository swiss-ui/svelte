<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    checked?: boolean
    disabled?: boolean
    id?: string
    name?: string
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let {
    checked = $bindable(false),
    disabled = false,
    id,
    name,
    class: className = '',
    children,
    ...rest
  }: Props = $props()

  function handleClick() {
    if (!disabled) {
      checked = !checked
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault()
      handleClick()
    }
  }
</script>

<button
  {id}
  type="button"
  role="switch"
  {disabled}
  aria-checked={checked}
  data-checked={checked || undefined}
  data-disabled={disabled || undefined}
  class={className || undefined}
  onclick={handleClick}
  onkeydown={handleKeydown}
  {...rest}
>
  <span aria-hidden="true" data-slot="thumb"></span>
  {#if children}
    <span data-slot="label">
      {@render children()}
    </span>
  {/if}
  <input
    type="checkbox"
    {name}
    bind:checked
    {disabled}
    tabindex="-1"
    aria-hidden="true"
    style="position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); border: 0;"
  />
</button>
