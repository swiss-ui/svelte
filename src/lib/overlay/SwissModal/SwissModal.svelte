<script lang="ts">
  import { setContext } from 'svelte'
  import type { Snippet } from 'svelte'
  import { MODAL_KEY } from './types.js'
  import type { ModalContext } from './types.js'

  interface Props {
    open?: boolean
    onclose?: () => void
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let {
    open = $bindable(false),
    onclose,
    class: className = '',
    children,
    ...rest
  }: Props = $props()

  const titleId = `swiss-modal-title-${Math.random().toString(36).slice(2, 9)}`
  const descId = `swiss-modal-desc-${Math.random().toString(36).slice(2, 9)}`

  function close() {
    open = false
    onclose?.()
  }

  const context: ModalContext = {
    get open() { return open },
    close,
    titleId,
    descId,
  }

  setContext(MODAL_KEY, context)

  $effect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  })
</script>

{#if open}
  <div
    data-modal-root
    class={className || undefined}
    {...rest}
  >
    {@render children?.()}
  </div>
{/if}
