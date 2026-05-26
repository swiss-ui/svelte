<script lang="ts">
  import SwissTooltip from '../overlay/SwissTooltip/SwissTooltip.svelte'
  import type { Snippet } from 'svelte'
  import type { Placement } from '../actions/autoPlacement.js'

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

  let { class: cls = '', open = $bindable(false), children, content, ...rest }: Props = $props()
</script>

<SwissTooltip class="swiss-tooltip {cls}" bind:open {content} {...rest}>
  {@render children?.()}
</SwissTooltip>
