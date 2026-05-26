<script lang="ts">
  import SwissDropdownTrigger from '../overlay/SwissDropdown/SwissDropdownTrigger.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', children, ...rest }: Props = $props()
</script>

<SwissDropdownTrigger class="swiss-dropdown-trigger {cls}" {...rest}>
  {@render children?.()}
</SwissDropdownTrigger>
