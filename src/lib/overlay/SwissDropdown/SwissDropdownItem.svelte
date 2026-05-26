<script lang="ts">
  import { getContext } from 'svelte'
  import type { Snippet } from 'svelte'
  import { DROPDOWN_KEY } from './types.js'
  import type { DropdownContext } from './types.js'

  interface Props {
    disabled?: boolean
    onselect?: () => void
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let {
    disabled = false,
    onselect,
    class: className = '',
    children,
    ...rest
  }: Props = $props()

  const dropdown = getContext<DropdownContext>(DROPDOWN_KEY)

  let index = $state(-1)

  $effect(() => {
    index = dropdown.registerItem()
    return () => dropdown.unregisterItem(index)
  })

  const isActive = $derived(dropdown.activeIndex === index)

  function handleClick() {
    if (disabled) return
    onselect?.()
    dropdown.close()
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleClick()
    }
  }

  function handleMouseEnter() {
    dropdown.setActiveIndex(index)
  }
</script>

<div
  role="menuitem"
  tabindex={disabled ? -1 : 0}
  aria-disabled={disabled || undefined}
  data-active={isActive || undefined}
  data-disabled={disabled || undefined}
  data-slot="item"
  class={className || undefined}
  onclick={handleClick}
  onkeydown={handleKeydown}
  onmouseenter={handleMouseEnter}
  {...rest}
>
  {@render children?.()}
</div>
