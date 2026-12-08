<script>
  import { page } from '$app/state';
</script>

<svelte:head>
  <title>{page.status === 404 ? 'Page Not Found' : 'Error'} — Shiki service</title>
</svelte:head>

<!-- As on garnerphp.com: one line of text, no heading -->
<main class="w-full max-w-152 p-4">
  <p class="text-xl">
    {page.status === 404 ? 'This page could not be found.' : 'Something went wrong.'}<br />
    Return back <a href="/" class="underline">home</a>.
  </p>
</main>
