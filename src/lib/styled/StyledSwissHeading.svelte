<script lang="ts">
  import SwissHeading from '../typography/SwissHeading/SwissHeading.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    el?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
    level?: 1 | 2 | 3 | 4 | 5 | 6
    size?: string
    weight?: string
    align?: string
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', children, ...rest }: Props = $props()
</script>

<SwissHeading class="swiss-heading {cls}" {...rest}>
  {@render children?.()}
</SwissHeading>
