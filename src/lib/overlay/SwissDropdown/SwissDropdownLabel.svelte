<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: className = '', children, ...rest } = $props()
</script>

<div
  data-slot="label"
  aria-hidden="true"
  class={className || undefined}
  {...rest}
>
  {@render children?.()}
</div>
