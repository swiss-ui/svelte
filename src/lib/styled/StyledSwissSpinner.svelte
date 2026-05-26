<script lang="ts">
  import SwissSpinner from '../feedback/SwissSpinner/SwissSpinner.svelte'

  interface Props {
    size?: 'sm' | 'md' | 'lg' | number
    color?: string
    label?: string
    class?: string
    [key: string]: unknown
  }

  let { class: cls = '', ...rest }: Props = $props()
</script>

<SwissSpinner class="swiss-spinner {cls}" {...rest} />
