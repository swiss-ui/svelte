<script lang="ts">
  import SwissDropdownLabel from '../overlay/SwissDropdown/SwissDropdownLabel.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', children, ...rest }: Props = $props()
</script>

<SwissDropdownLabel class="swiss-dropdown-label {cls}" {...rest}>
  {@render children?.()}
</SwissDropdownLabel>
