<script lang="ts">
  import { getContext } from 'svelte'
  import type { Snippet } from 'svelte'
  import { DROPDOWN_KEY } from './types.js'
  import type { DropdownContext } from './types.js'
  import { portal } from '../../actions/portal.js'
  import { clickOutside } from '../../actions/clickOutside.js'
  import { escapeKey } from '../../actions/escapeKey.js'
  import { autoPlacement } from '../../actions/autoPlacement.js'
  import type { Placement } from '../../actions/autoPlacement.js'

  interface Props {
    placement?: Placement
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let {
    placement = 'bottom-start',
    class: className = '',
    children,
    ...rest
  }: Props = $props()

  const dropdown = getContext<DropdownContext>(DROPDOWN_KEY)

  function handleKeydown(event: KeyboardEvent) {
    if (!dropdown.open) return

    const count = dropdown.itemCount
    const current = dropdown.activeIndex

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        dropdown.setActiveIndex(current < count - 1 ? current + 1 : 0)
        break
      case 'ArrowUp':
        event.preventDefault()
        dropdown.setActiveIndex(current > 0 ? current - 1 : count - 1)
        break
      case 'Home':
        event.preventDefault()
        dropdown.setActiveIndex(0)
        break
      case 'End':
        event.preventDefault()
        dropdown.setActiveIndex(count - 1)
        break
      case 'Escape':
        dropdown.close()
        dropdown.triggerEl?.focus()
        break
    }
  }
</script>

{#if dropdown.open}
  <div use:portal={'body'}>
    <div
      role="menu"
      data-slot="content"
      data-placement={placement}
      class={className || undefined}
      use:autoPlacement={{ trigger: dropdown.triggerEl, placement, offset: 4 }}
      use:clickOutside={dropdown.close}
      use:escapeKey={() => { dropdown.close(); dropdown.triggerEl?.focus() }}
      onkeydown={handleKeydown}
      {...rest}
    >
      {@render children?.()}
    </div>
  </div>
{/if}
