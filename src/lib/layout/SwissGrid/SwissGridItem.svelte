<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    colSpan?: number | string
    rowSpan?: number | string
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { colSpan, rowSpan, class: className = '', children, ...rest }: Props = $props()

  const style = $derived(
    [
      colSpan != null ? `--col-span: ${colSpan}` : null,
      rowSpan != null ? `--row-span: ${rowSpan}` : null,
    ]
      .filter(Boolean)
      .join('; '),
  )
</script>

<div
  data-col-span={colSpan != null ? String(colSpan) : undefined}
  data-row-span={rowSpan != null ? String(rowSpan) : undefined}
  class={className || undefined}
  style={style || undefined}
  {...rest}
>
  {@render children?.()}
</div>
