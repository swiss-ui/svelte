<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    cols?: number | string
    gap?: string | number
    align?: string
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { cols, gap, align, class: className = '', children, ...rest }: Props = $props()

  const style = $derived(
    [
      cols != null ? `--grid-cols: ${cols}` : null,
      gap != null ? `--grid-gap: ${typeof gap === 'number' ? `${gap}px` : gap}` : null,
      align ? `--grid-align: ${align}` : null,
    ]
      .filter(Boolean)
      .join('; '),
  )
</script>

<div
  data-cols={cols != null ? String(cols) : undefined}
  class={className || undefined}
  style={style || undefined}
  {...rest}
>
  {@render children?.()}
</div>
