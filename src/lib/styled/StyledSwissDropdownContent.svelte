<script lang="ts">
  import SwissDropdownContent from '../overlay/SwissDropdown/SwissDropdownContent.svelte'
  import type { Snippet } from 'svelte'
  import type { Placement } from '../actions/autoPlacement.js'

  interface Props {
    placement?: Placement
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', children, ...rest }: Props = $props()
</script>

<SwissDropdownContent class="swiss-dropdown-content {cls}" {...rest}>
  {@render children?.()}
</SwissDropdownContent>
