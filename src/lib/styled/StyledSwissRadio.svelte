<script lang="ts">
  import SwissRadio from '../controls/SwissRadio/SwissRadio.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    value: string
    disabled?: boolean
    invalid?: boolean
    id?: string
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', children, ...rest }: Props = $props()
</script>

<SwissRadio class="swiss-radio {cls}" {...rest}>
  {@render children?.()}
</SwissRadio>
