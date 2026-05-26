<script lang="ts">
  import SwissDropdown from '../overlay/SwissDropdown/SwissDropdown.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    open?: boolean
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', open = $bindable(false), children, ...rest }: Props = $props()
</script>

<SwissDropdown class="swiss-dropdown {cls}" bind:open {...rest}>
  {@render children?.()}
</SwissDropdown>
