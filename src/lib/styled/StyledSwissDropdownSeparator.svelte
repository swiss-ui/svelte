<script lang="ts">
  import SwissDropdownSeparator from '../overlay/SwissDropdown/SwissDropdownSeparator.svelte'

  interface Props {
    class?: string
    [key: string]: unknown
  }

  let { class: cls = '', ...rest }: Props = $props()
</script>

<SwissDropdownSeparator class="swiss-dropdown-separator {cls}" {...rest} />
