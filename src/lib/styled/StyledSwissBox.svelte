<script lang="ts">
  import SwissBox from '../primitives/SwissBox/SwissBox.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    el?: string
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', children, ...rest }: Props = $props()
</script>

<SwissBox class="swiss-box {cls}" {...rest}>
  {@render children?.()}
</SwissBox>
