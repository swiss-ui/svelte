<script lang="ts">
  import SwissDropdownItem from '../overlay/SwissDropdown/SwissDropdownItem.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    disabled?: boolean
    onselect?: () => void
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', children, ...rest }: Props = $props()
</script>

<SwissDropdownItem class="swiss-dropdown-item {cls}" {...rest}>
  {@render children?.()}
</SwissDropdownItem>
