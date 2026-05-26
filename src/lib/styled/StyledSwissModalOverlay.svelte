<script lang="ts">
  import SwissModalOverlay from '../overlay/SwissModal/SwissModalOverlay.svelte'

  interface Props {
    closeOnClick?: boolean
    class?: string
    [key: string]: unknown
  }

  let { class: cls = '', ...rest }: Props = $props()
</script>

<SwissModalOverlay class="swiss-modal-overlay {cls}" {...rest} />
