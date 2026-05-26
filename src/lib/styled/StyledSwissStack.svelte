<script lang="ts">
  import SwissStack from '../layout/SwissStack/SwissStack.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    direction?: 'row' | 'column'
    gap?: string | number
    align?: string
    justify?: string
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', children, ...rest }: Props = $props()
</script>

<SwissStack class="swiss-stack {cls}" {...rest}>
  {@render children?.()}
</SwissStack>
