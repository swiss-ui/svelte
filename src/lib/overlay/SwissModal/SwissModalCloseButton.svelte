<script lang="ts">
  import { getContext } from 'svelte'
  import type { Snippet } from 'svelte'
  import { MODAL_KEY } from './types.js'
  import type { ModalContext } from './types.js'

  interface Props {
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: className = '', children, ...rest } = $props()

  const modal = getContext<ModalContext>(MODAL_KEY)
</script>

<button
  type="button"
  aria-label="Close"
  data-slot="close-button"
  class={className || undefined}
  onclick={modal.close}
  {...rest}
>
  {#if children}
    {@render children()}
  {:else}
    <span aria-hidden="true">&times;</span>
  {/if}
</button>
