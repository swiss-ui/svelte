<script lang="ts">
  import SwissModal from '../overlay/SwissModal/SwissModal.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    open?: boolean
    onclose?: () => void
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', open = $bindable(false), children, ...rest }: Props = $props()
</script>

<SwissModal class="swiss-modal {cls}" bind:open {...rest}>
  {@render children?.()}
</SwissModal>
