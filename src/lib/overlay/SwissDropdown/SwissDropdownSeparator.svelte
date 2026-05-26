<script lang="ts">
  interface Props {
    class?: string
    [key: string]: unknown
  }

  let { class: className = '', ...rest } = $props()
</script>

<div
  role="separator"
  data-slot="separator"
  class={className || undefined}
  {...rest}
></div>
