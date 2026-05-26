<script lang="ts">
  import SwissCheckbox from '../controls/SwissCheckbox/SwissCheckbox.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    checked?: boolean
    indeterminate?: boolean
    disabled?: boolean
    invalid?: boolean
    id?: string
    name?: string
    value?: string
    describedBy?: string
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', checked = $bindable(false), children, ...rest }: Props = $props()
</script>

<SwissCheckbox class="swiss-checkbox {cls}" bind:checked {...rest}>
  {@render children?.()}
</SwissCheckbox>
