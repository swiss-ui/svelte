<script lang="ts">
  import type { Snippet } from 'svelte'

  type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6

  interface Props {
    el?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
    level?: HeadingLevel
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'
    weight?: 'light' | 'regular' | 'medium' | 'semibold' | 'bold'
    align?: 'left' | 'center' | 'right'
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let {
    el,
    level = 2,
    size,
    weight,
    align,
    class: className = '',
    children,
    ...rest
  }: Props = $props()

  const tag = $derived(el ?? (`h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'))
</script>

<svelte:element
  this={tag}
  data-level={level}
  data-size={size}
  data-weight={weight}
  data-align={align}
  class={className || undefined}
  {...rest}
>
  {@render children?.()}
</svelte:element>
