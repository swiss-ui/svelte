<script lang="ts">
  import SwissButton from '../controls/SwissButton/SwissButton.svelte'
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

  let { class: cls = '', children, leftIcon, rightIcon, ...rest }: Props = $props()
</script>

<SwissButton class="swiss-button {cls}" {...rest}>
  {#snippet leftIcon()}{@render leftIcon?.()}{/snippet}
  {#snippet rightIcon()}{@render rightIcon?.()}{/snippet}
  {@render children?.()}
</SwissButton>
