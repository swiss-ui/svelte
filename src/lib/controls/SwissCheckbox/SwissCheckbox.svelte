<script lang="ts">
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

  let {
    checked = $bindable(false),
    indeterminate = false,
    disabled = false,
    invalid = false,
    id,
    name,
    value,
    describedBy,
    class: className = '',
    children,
    ...rest
  }: Props = $props()

  let inputEl: HTMLInputElement | undefined = $state()

  $effect(() => {
    if (inputEl) {
      inputEl.indeterminate = indeterminate
    }
  })
</script>

<label
  data-disabled={disabled || undefined}
  data-invalid={invalid || undefined}
  data-checked={checked || undefined}
  data-indeterminate={indeterminate || undefined}
  class={className || undefined}
>
  <input
    bind:this={inputEl}
    {id}
    {name}
    {value}
    {disabled}
    type="checkbox"
    bind:checked
    aria-invalid={invalid || undefined}
    aria-describedby={describedBy}
    aria-checked={indeterminate ? 'mixed' : checked}
    style="position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); border: 0;"
    {...rest}
  />
  <span aria-hidden="true" data-slot="indicator"></span>
  {#if children}
    <span data-slot="label">
      {@render children()}
    </span>
  {/if}
</label>
