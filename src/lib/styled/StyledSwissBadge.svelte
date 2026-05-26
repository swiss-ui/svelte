<script lang="ts">
  import SwissBadge from '../feedback/SwissBadge/SwissBadge.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    variant?: 'solid' | 'outline' | 'subtle'
    color?: string
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', children, ...rest }: Props = $props()
</script>

<SwissBadge class="swiss-badge {cls}" {...rest}>
  {@render children?.()}
</SwissBadge>
