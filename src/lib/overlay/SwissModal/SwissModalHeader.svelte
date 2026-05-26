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

<div
  id={modal.titleId}
  data-slot="header"
  class={className || undefined}
  {...rest}
>
  {@render children?.()}
</div>
