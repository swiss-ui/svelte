<script lang="ts">
  import SwissModalContent from '../overlay/SwissModal/SwissModalContent.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', children, ...rest }: Props = $props()
</script>

<SwissModalContent class="swiss-modal-content {cls}" {...rest}>
  {@render children?.()}
</SwissModalContent>
