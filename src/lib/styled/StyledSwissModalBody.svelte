<script lang="ts">
  import SwissModalBody from '../overlay/SwissModal/SwissModalBody.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', children, ...rest }: Props = $props()
</script>

<SwissModalBody class="swiss-modal-body {cls}" {...rest}>
  {@render children?.()}
</SwissModalBody>
