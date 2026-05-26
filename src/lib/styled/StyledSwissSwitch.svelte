<script lang="ts">
  import SwissSwitch from '../controls/SwissSwitch/SwissSwitch.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    checked?: boolean
    disabled?: boolean
    id?: string
    name?: string
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', checked = $bindable(false), children, ...rest }: Props = $props()
</script>

<SwissSwitch class="swiss-switch {cls}" bind:checked {...rest}>
  {@render children?.()}
</SwissSwitch>
