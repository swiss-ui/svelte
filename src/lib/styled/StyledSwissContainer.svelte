<script lang="ts">
  import SwissContainer from '../layout/SwissContainer/SwissContainer.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
    class?: string
    children?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', children, ...rest }: Props = $props()
</script>

<SwissContainer class="swiss-container {cls}" {...rest}>
  {@render children?.()}
</SwissContainer>
