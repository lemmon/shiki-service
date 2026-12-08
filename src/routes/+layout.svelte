<script>
  import '../app.css';

  import PageLoader from '#lib/components/PageLoader.svelte';
  import { dev } from '$app/env';
  import { navigating } from '$app/state';

  let { children } = $props();
</script>

<svelte:head>
  <!-- Breakpoint, viewport size and spacing rulers (Shift+G). github.com/lemmon/dev-toolbar -->
  {#if dev}
    <script
      type="module"
      src="https://cdn.jsdelivr.net/gh/lemmon/dev-toolbar@1/dev-toolbar.js"
    ></script>
  {/if}
</svelte:head>

<PageLoader loading={Boolean(navigating.to)} />

<div class="grid min-h-svh place-items-center">
  {@render children()}
</div>
