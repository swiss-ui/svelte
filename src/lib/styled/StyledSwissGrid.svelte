<script lang="ts">
  import SwissGrid from '../layout/SwissGrid/SwissGrid.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    cols?: number | string
    gap?: string | number
    align?: string
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', children, ...rest }: Props = $props()
</script>

<SwissGrid class="swiss-grid {cls}" {...rest}>
  {@render children?.()}
</SwissGrid>
