<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    variant?: 'info' | 'success' | 'warning' | 'error'
    class?: string
    icon?: Snippet
    title?: Snippet
    description?: Snippet
    actions?: Snippet
    [key: string]: unknown
  }

  let {
    variant = 'info',
    class: className = '',
    icon,
    title,
    description,
    actions,
    ...rest
  }: Props = $props()
</script>

<div
  role="alert"
  data-variant={variant}
  class={className || undefined}
  {...rest}
>
  {#if icon}
    <div data-slot="icon" aria-hidden="true">
      {@render icon()}
    </div>
  {/if}
  <div data-slot="content">
    {#if title}
      <div data-slot="title">
        {@render title()}
      </div>
    {/if}
    {#if description}
      <div data-slot="description">
        {@render description()}
      </div>
    {/if}
  </div>
  {#if actions}
    <div data-slot="actions">
      {@render actions()}
    </div>
  {/if}
</div>
