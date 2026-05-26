<script lang="ts">
  import SwissModalFooter from '../overlay/SwissModal/SwissModalFooter.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', children, ...rest }: Props = $props()
</script>

<SwissModalFooter class="swiss-modal-footer {cls}" {...rest}>
  {@render children?.()}
</SwissModalFooter>
