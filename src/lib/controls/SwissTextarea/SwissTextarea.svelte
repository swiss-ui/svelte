<script lang="ts">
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

  let {
    value = $bindable(''),
    rows = 3,
    resize = 'vertical',
    autoResize = false,
    disabled = false,
    invalid = false,
    id,
    describedBy,
    placeholder,
    class: className = '',
    ...rest
  }: Props = $props()

  let textareaEl: HTMLTextAreaElement | undefined = $state()

  $effect(() => {
    if (!autoResize || !textareaEl) return
    textareaEl.style.height = 'auto'
    textareaEl.style.height = `${textareaEl.scrollHeight}px`
  })

  function handleInput() {
    if (!autoResize || !textareaEl) return
    textareaEl.style.height = 'auto'
    textareaEl.style.height = `${textareaEl.scrollHeight}px`
  }
</script>

<textarea
  bind:this={textareaEl}
  {id}
  {rows}
  {disabled}
  {placeholder}
  bind:value
  oninput={handleInput}
  aria-invalid={invalid || undefined}
  aria-describedby={describedBy}
  data-resize={resize}
  data-auto-resize={autoResize || undefined}
  data-invalid={invalid || undefined}
  style={resize !== 'vertical' ? `resize: ${resize}` : undefined}
  class={className || undefined}
  {...rest}
></textarea>
