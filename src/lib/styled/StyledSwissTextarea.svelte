<script lang="ts">
  import SwissTextarea from '../controls/SwissTextarea/SwissTextarea.svelte'

  interface Props {
    value?: string
    rows?: number
    resize?: 'none' | 'vertical' | 'horizontal' | 'both'
    autoResize?: boolean
    disabled?: boolean
    invalid?: boolean
    id?: string
    describedBy?: string
    placeholder?: string
    class?: string
    [key: string]: unknown
  }

  let { class: cls = '', value = $bindable(''), ...rest }: Props = $props()
</script>

<SwissTextarea class="swiss-textarea {cls}" bind:value {...rest} />
