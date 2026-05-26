<script lang="ts">
  import SwissModalCloseButton from '../overlay/SwissModal/SwissModalCloseButton.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', children, ...rest }: Props = $props()
</script>

<SwissModalCloseButton class="swiss-modal-close-button {cls}" {...rest}>
  {@render children?.()}
</SwissModalCloseButton>
