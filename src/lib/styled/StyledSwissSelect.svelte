<script lang="ts">
  import SwissSelect from '../controls/SwissSelect/SwissSelect.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    value?: string
    size?: 'sm' | 'md' | 'lg'
    disabled?: boolean
    invalid?: boolean
    id?: string
    describedBy?: string
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', value = $bindable(''), children, ...rest }: Props = $props()
</script>

<SwissSelect class="swiss-select {cls}" bind:value {...rest}>
  {@render children?.()}
</SwissSelect>
