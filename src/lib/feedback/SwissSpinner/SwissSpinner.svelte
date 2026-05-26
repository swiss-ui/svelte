<script lang="ts">
  interface Props {
    size?: 'sm' | 'md' | 'lg' | number
    color?: string
    label?: string
    class?: string
    [key: string]: unknown
  }

  let {
    size = 'md',
    color = 'currentColor',
    label = 'Loading',
    class: className = '',
    ...rest
  }: Props = $props()

  const sizePx = $derived(
    typeof size === 'number'
      ? size
      : size === 'sm'
        ? 16
        : size === 'lg'
          ? 32
          : 24,
  )
</script>

<svg
  role="status"
  aria-label={label}
  width={sizePx}
  height={sizePx}
  viewBox="0 0 24 24"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  data-size={typeof size === 'string' ? size : undefined}
  class={className || undefined}
  style={undefined}
  {...rest}
>
  <circle
    cx="12"
    cy="12"
    r="10"
    stroke={color}
    stroke-width="3"
    stroke-linecap="round"
    stroke-dasharray="31.4 62.8"
    opacity="0.25"
  />
  <circle
    cx="12"
    cy="12"
    r="10"
    stroke={color}
    stroke-width="3"
    stroke-linecap="round"
    stroke-dasharray="15.7 62.8"
  />
</svg>

<style>
  @keyframes swiss-spin {
    to {
      transform: rotate(360deg);
    }
  }

  svg {
    animation: swiss-spin 0.75s linear infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    svg {
      animation: none;
    }
  }
</style>
