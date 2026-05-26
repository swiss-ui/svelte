<script lang="ts">
  import SwissModalHeader from '../overlay/SwissModal/SwissModalHeader.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', children, ...rest }: Props = $props()
</script>

<SwissModalHeader class="swiss-modal-header {cls}" {...rest}>
  {@render children?.()}
</SwissModalHeader>
