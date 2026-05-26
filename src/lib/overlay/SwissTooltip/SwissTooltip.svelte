<script lang="ts">
  import type { Snippet } from 'svelte'
  import { portal } from '../../actions/portal.js'
  import { autoPlacement } from '../../actions/autoPlacement.js'
  import type { Placement } from '../../actions/autoPlacement.js'

  interface Props {
    open?: boolean
    placement?: Placement
    delay?: number
    disabled?: boolean
    class?: string
    children?: Snippet
    content?: Snippet
    [key: string]: unknown
  }

  let {
    open = $bindable(false),
    placement = 'bottom',
    delay = 300,
    disabled = false,
    class: className = '',
    children,
    content,
    ...rest
  }: Props = $props()

  let triggerEl: HTMLElement | undefined = $state()
  let timer: ReturnType<typeof setTimeout> | undefined

  function show() {
    if (disabled) return
    timer = setTimeout(() => { open = true }, delay)
  }

  function hide() {
    if (timer) clearTimeout(timer)
    open = false
  }

  function handleFocus() { show() }
  function handleBlur() { hide() }
  function handleMouseEnter() { show() }
  function handleMouseLeave() { hide() }
</script>

<span
  bind:this={triggerEl}
  data-tooltip-trigger
  onmouseenter={handleMouseEnter}
  onmouseleave={handleMouseLeave}
  onfocus={handleFocus}
  onblur={handleBlur}
>
  {@render children?.()}
</span>

{#if open && content && triggerEl}
  <div use:portal={'body'}>
    <div
      role="tooltip"
      data-placement={placement}
      class={className || undefined}
      use:autoPlacement={{ trigger: triggerEl, placement, offset: 8 }}
      {...rest}
    >
      {@render content()}
    </div>
  </div>
{/if}
