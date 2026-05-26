<script lang="ts">
  import SwissInput from '../controls/SwissInput/SwissInput.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    value?: string
    size?: 'sm' | 'md' | 'lg'
    type?: string
    disabled?: boolean
    invalid?: boolean
    id?: string
    describedBy?: string
    placeholder?: string
    class?: string
    leftAddon?: Snippet
    rightAddon?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', value = $bindable(''), leftAddon, rightAddon, ...rest }: Props = $props()
</script>

<SwissInput
  class="swiss-input {cls}"
  bind:value
  {...rest}
>
  {#snippet leftAddon()}{@render leftAddon?.()}{/snippet}
  {#snippet rightAddon()}{@render rightAddon?.()}{/snippet}
</SwissInput>
