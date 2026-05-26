<script lang="ts">
  import SwissText from '../typography/SwissText/SwissText.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    el?: string
    size?: string
    weight?: string
    align?: string
    color?: string
    truncate?: boolean
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', children, ...rest }: Props = $props()
</script>

<SwissText class="swiss-text {cls}" {...rest}>
  {@render children?.()}
</SwissText>
