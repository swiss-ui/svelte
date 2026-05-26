<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    el?: string
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
    weight?: 'light' | 'regular' | 'medium' | 'semibold' | 'bold'
    align?: 'left' | 'center' | 'right'
    color?: string
    truncate?: boolean
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let {
    el = 'p',
    size,
    weight,
    align,
    color,
    truncate = false,
    class: className = '',
    children,
    ...rest
  }: Props = $props()
</script>

<svelte:element
  this={el}
  data-size={size}
  data-weight={weight}
  data-align={align}
  data-color={color}
  data-truncate={truncate || undefined}
  class={className || undefined}
  {...rest}
>
  {@render children?.()}
</svelte:element>
