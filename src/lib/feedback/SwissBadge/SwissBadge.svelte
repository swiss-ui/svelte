<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    variant?: 'solid' | 'outline' | 'subtle'
    color?: string
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let {
    variant = 'solid',
    color,
    class: className = '',
    children,
    ...rest
  }: Props = $props()
</script>

<span
  data-variant={variant}
  data-color={color}
  class={className || undefined}
  {...rest}
>
  {@render children?.()}
</span>
