<script lang="ts">
  import { setContext } from 'svelte'
  import type { Snippet } from 'svelte'
  import { DROPDOWN_KEY } from './types.js'
  import type { DropdownContext } from './types.js'

  interface Props {
    open?: boolean
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let {
    open = $bindable(false),
    class: className = '',
    children,
    ...rest
  }: Props = $props()

  let triggerEl: HTMLElement | null = $state(null)
  let activeIndex = $state(-1)
  let itemCount = $state(0)

  function close() {
    open = false
    activeIndex = -1
  }

  function setTriggerEl(el: HTMLElement | null) {
    triggerEl = el
  }

  function setActiveIndex(index: number) {
    activeIndex = index
  }

  function registerItem(): number {
    return itemCount++
  }

  function unregisterItem(_index: number) {
    itemCount--
  }

  const context: DropdownContext = {
    get open() { return open },
    close,
    get triggerEl() { return triggerEl },
    setTriggerEl,
    get activeIndex() { return activeIndex },
    setActiveIndex,
    get itemCount() { return itemCount },
    registerItem,
    unregisterItem,
  }

  setContext(DROPDOWN_KEY, context)
</script>

<div
  data-dropdown
  class={className || undefined}
  {...rest}
>
  {@render children?.()}
</div>
