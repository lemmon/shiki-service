<script>
  import CopyButton from '#lib/components/CopyButton.svelte';

  let { data } = $props();

  const description =
    "Send code and a language, get Shiki's highlighted HTML back, ready to put on a page. For sites that can't run Shiki themselves, such as PHP ones.";

  let command = $state();
</script>

<svelte:head>
  <title>Shiki service — Syntax highlighting over HTTP</title>
  <meta name="description" content={description} />
</svelte:head>

<main class="w-full max-w-152 space-y-6 p-4">
  <p class="text-xl font-semibold tracking-tight text-blue-strong">Shiki service</p>
  <h1 class="max-w-lg text-5xl font-medium tracking-tight text-balance">
    Syntax highlighting over&nbsp;HTTP
  </h1>
  <p class="text-xl text-current/60">{description} Try it from your terminal:</p>
  <div
    class="flex rounded-lg bg-neutral-50 shadow-[0_0_0_1px_var(--color-neutral-200),0_1px_0_1px_var(--color-neutral-200)]"
  >
    <!-- Shiki's pre, on the panel's grey instead of the theme's white, and
    wrapping rather than scrolling -->
    <div
      bind:this={command}
      class="min-w-0 flex-1 text-base/6 [&_pre]:bg-transparent! [&_pre]:p-4 [&_pre]:wrap-anywhere [&_pre]:whitespace-pre-wrap max-sm:[&_pre]:[line-break:anywhere]"
    >
      <!-- eslint-disable-next-line svelte/no-at-html-tags -- Shiki's own output, from a fixed command -->
      {@html data.command}
    </div>
    <CopyButton source={command} />
  </div>
  <div class="flex flex-wrap gap-2">
    <a href="https://github.com/lemmon/shiki-service" class="button bg-foreground text-background">
      GitHub
    </a>
  </div>
</main>
