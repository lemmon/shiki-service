<script>
  let { data } = $props();
</script>

<svelte:head>
  <title>Demo — Shiki service</title>
  <!-- Examples for checking themes, not linked from anywhere -->
  <meta name="robots" content="noindex" />
</svelte:head>

<main class="w-full max-w-3xl space-y-6 p-4">
  <h1 class="text-xl font-semibold tracking-tight text-blue-strong">{data.theme}</h1>
  <div class="space-y-6">
    {#each data.examples as { language, html } (language)}
      <section class="min-w-0 space-y-2">
        <h2 class="text-lg text-current/60">{language}</h2>
        <!-- The panel's grey, as on the home page, for the light theme; other
        themes keep their own background -->
        <div
          class={[
            'text-base/6 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:p-5',
            data.theme === 'tablo-light' &&
              '[&_pre]:bg-neutral-50! [&_pre]:shadow-[0_0_0_1px_var(--color-neutral-200),0_1px_0_1px_var(--color-neutral-200)]',
          ]}
        >
          <!-- eslint-disable-next-line svelte/no-at-html-tags -- Shiki's own output, from fixed examples -->
          {@html html}
        </div>
      </section>
    {/each}
  </div>
</main>
