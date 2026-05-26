<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    el?: string
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { el = 'span', class: className = '', children, ...rest }: Props = $props()
</script>

<svelte:element this={el} class={className || undefined} {...rest}>
  {@render children?.()}
</svelte:element>
