<script lang="ts">
  import { getContext } from 'svelte'
  import { portal } from '../../actions/portal.js'
  import { MODAL_KEY } from './types.js'
  import type { ModalContext } from './types.js'

  interface Props {
    closeOnClick?: boolean
    class?: string
    [key: string]: unknown
  }

  let { closeOnClick = true, class: className = '', ...rest } = $props()

  const modal = getContext<ModalContext>(MODAL_KEY)

  function handleClick() {
    if (closeOnClick) {
      modal.close()
    }
  }
</script>

<div
  use:portal={'body'}
  data-slot="overlay"
  aria-hidden="true"
  class={className || undefined}
  onclick={handleClick}
  {...rest}
></div>
