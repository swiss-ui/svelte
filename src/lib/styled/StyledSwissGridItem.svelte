<script lang="ts">
  import SwissGridItem from '../layout/SwissGrid/SwissGridItem.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    colSpan?: number | string
    rowSpan?: number | string
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', children, ...rest }: Props = $props()
</script>

<SwissGridItem class="swiss-grid-item {cls}" {...rest}>
  {@render children?.()}
</SwissGridItem>
