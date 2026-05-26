<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { size = 'lg', class: className = '', children, ...rest }: Props = $props()
</script>

<div
  data-size={size}
  class={className || undefined}
  {...rest}
>
  {@render children?.()}
</div>
