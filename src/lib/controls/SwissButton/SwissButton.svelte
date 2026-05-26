<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    el?: string
    variant?: 'solid' | 'outline' | 'ghost' | 'link'
    size?: 'sm' | 'md' | 'lg'
    type?: 'button' | 'submit' | 'reset'
    loading?: boolean
    disabled?: boolean
    class?: string
    children?: Snippet
    leftIcon?: Snippet
    rightIcon?: Snippet
    [key: string]: unknown
  }

  let {
    el = 'button',
    variant = 'solid',
    size = 'md',
    type = 'button',
    loading = false,
    disabled = false,
    class: className = '',
    children,
    leftIcon,
    rightIcon,
    ...rest
  }: Props = $props()

  const isDisabled = $derived(disabled || loading)
</script>

<svelte:element
  this={el}
  type={el === 'button' ? type : undefined}
  disabled={el === 'button' ? isDisabled : undefined}
  aria-disabled={el !== 'button' ? isDisabled || undefined : undefined}
  aria-busy={loading || undefined}
  data-variant={variant}
  data-size={size}
  data-loading={loading || undefined}
  data-disabled={isDisabled || undefined}
  class={className || undefined}
  {...rest}
>
  {#if leftIcon}
    {@render leftIcon()}
  {/if}
  {@render children?.()}
  {#if rightIcon}
    {@render rightIcon()}
  {/if}
</svelte:element>
