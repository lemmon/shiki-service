<script>
  import { onMount } from 'svelte';

  // Copies the text of source, an element, as it reads at the click. Shows
  // only once the page runs and has the clipboard API (missing on plain HTTP
  // outside localhost), so there's never a button that can't work.
  let { source } = $props();

  let available = $state(false);
  let copied = $state(false);
  let timeout;

  onMount(() => {
    available = Boolean(navigator.clipboard);
    return () => clearTimeout(timeout);
  });

  function copy() {
    navigator.clipboard
      .writeText(source.textContent.replace(/\n$/, ''))
      .then(() => {
        clearTimeout(timeout);
        copied = true;
        timeout = setTimeout(() => (copied = false), 1000);
      })
      .catch(() => {});
  }
</script>

{#if available}
  <!-- 6px corners inside the panel's 8px, as on toss. Exactly concentric
  (8px less the 8px margin) would be square. -->
  <button
    type="button"
    class="m-2 flex cursor-pointer items-center justify-center self-start rounded-md p-2.5 text-current/60 hover:bg-neutral-500/5 focus-visible:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-strong"
    aria-label="Copy to clipboard"
    onclick={copy}
  >
    {#if copied}
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
        <path d="M8 15 3 10 4.06 8.94 8 12.88 15.94 4.94 17 6Z" />
      </svg>
    {:else}
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
        <path
          d="M16.5 7.5V16.5H7.5V7.5H16.5M16.5 6H7.5A1.5 1.5 0 0 0 6 7.5V16.5A1.5 1.5 0 0 0 7.5 18H16.5A1.5 1.5 0 0 0 18 16.5V7.5A1.5 1.5 0 0 0 16.5 6Z"
        /><path d="M3.5 12H2V3.5A1.5 1.5 0 0 1 3.5 2H12V3.5H3.5Z" />
      </svg>
    {/if}
  </button>
{/if}
<!-- The icon swap is silent, so screen readers hear the copy here. The region
stays in the page, because one added along with its text is not announced. -->
<span class="sr-only" role="status">
  {#if copied}Copied to clipboard{/if}
</span>
