<script lang="ts">
  import { getContext } from 'svelte'
  import type { Snippet } from 'svelte'
  import { portal } from '../../actions/portal.js'
  import { focusTrap } from '../../actions/focusTrap.js'
  import { escapeKey } from '../../actions/escapeKey.js'
  import { MODAL_KEY } from './types.js'
  import type { ModalContext } from './types.js'
  import { fade, scale } from 'svelte/transition'

  interface Props {
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: className = '', children, ...rest } = $props()

  const modal = getContext<ModalContext>(MODAL_KEY)
</script>

<div use:portal={'body'}>
  {#if modal.open}
    <div
      use:focusTrap={modal.open}
      use:escapeKey={modal.close}
      role="dialog"
      aria-modal="true"
      aria-labelledby={modal.titleId}
      aria-describedby={modal.descId}
      tabindex="-1"
      data-slot="content"
      class={className || undefined}
      in:scale={{ duration: 200, start: 0.95 }}
      out:scale={{ duration: 150, start: 0.95 }}
      {...rest}
    >
      {@render children?.()}
    </div>
  {/if}
</div>
