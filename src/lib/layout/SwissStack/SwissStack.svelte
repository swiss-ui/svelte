<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    direction?: 'row' | 'column'
    gap?: string | number
    align?: string
    justify?: string
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let {
    direction = 'column',
    gap,
    align,
    justify,
    class: className = '',
    children,
    ...rest
  }: Props = $props()

  const style = $derived(
    [
      direction !== 'column' ? `--stack-direction: ${direction}` : null,
      gap != null ? `--stack-gap: ${typeof gap === 'number' ? `${gap}px` : gap}` : null,
      align ? `--stack-align: ${align}` : null,
      justify ? `--stack-justify: ${justify}` : null,
    ]
      .filter(Boolean)
      .join('; '),
  )
</script>

<div
  data-direction={direction}
  data-gap={gap != null ? String(gap) : undefined}
  class={className || undefined}
  style={style || undefined}
  {...rest}
>
  {@render children?.()}
</div>
