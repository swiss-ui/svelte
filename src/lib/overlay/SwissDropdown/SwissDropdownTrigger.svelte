<script lang="ts">
  import { getContext } from 'svelte'
  import type { Snippet } from 'svelte'
  import { DROPDOWN_KEY } from './types.js'
  import type { DropdownContext } from './types.js'

  interface Props {
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: className = '', children, ...rest } = $props()

  const dropdown = getContext<DropdownContext>(DROPDOWN_KEY)

  let el: HTMLElement | undefined = $state()

  $effect(() => {
    dropdown.setTriggerEl(el ?? null)
    return () => dropdown.setTriggerEl(null)
  })

  function handleClick() {
    dropdown.open = !dropdown.open
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      dropdown.open = true
      dropdown.setActiveIndex(0)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      dropdown.open = true
      dropdown.setActiveIndex(dropdown.itemCount - 1)
    }
  }
</script>

<button
  bind:this={el}
  type="button"
  aria-haspopup="menu"
  aria-expanded={dropdown.open}
  data-slot="trigger"
  class={className || undefined}
  onclick={handleClick}
  onkeydown={handleKeydown}
  {...rest}
>
  {@render children?.()}
</button>
