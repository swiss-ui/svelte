<script lang="ts">
  import SwissRadioGroup from '../controls/SwissRadio/SwissRadioGroup.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    value?: string
    name?: string
    disabled?: boolean
    orientation?: 'horizontal' | 'vertical'
    class?: string
    children?: Snippet
    onchange?: (value: string) => void
    [key: string]: unknown
  }

  let { class: cls = '', value = $bindable(undefined), children, ...rest }: Props = $props()
</script>

<SwissRadioGroup class="swiss-radio-group {cls}" bind:value {...rest}>
  {@render children?.()}
</SwissRadioGroup>
