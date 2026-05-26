<script lang="ts">
  import SwissAlert from '../feedback/SwissAlert/SwissAlert.svelte'
  import type { Snippet } from 'svelte'

  interface Props {
    variant?: 'info' | 'success' | 'warning' | 'error'
    class?: string
    icon?: Snippet
    title?: Snippet
    description?: Snippet
    actions?: Snippet
    [key: string]: unknown
  }

  let { class: cls = '', icon, title, description, actions, ...rest }: Props = $props()
</script>

<SwissAlert class="swiss-alert {cls}" {icon} {title} {description} {actions} {...rest} />
