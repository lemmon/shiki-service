<script>
  // From lemmon/design. The loading bar along the top of the window. Rendered
  // once, in the root layout, with loading set while a SvelteKit navigation
  // loads. How far along a load is can't be known, so the bar shows up after a
  // moment, creeps towards the end without reaching it, then fills and fades
  // once loading stops. It is decorative: the router announces the new page itself.
  let { loading = false } = $props();

  // How far the bar has got, from 0 to 1. At 0 it isn't there.
  let value = $state(0);
  let finishing = $state(false);
  let hide;

  $effect(() => {
    if (!loading) return;
    // A load during the fade starts a fresh bar instead of running it backwards
    clearTimeout(hide);
    value = 0;
    finishing = false;

    // A load quicker than the first wait never shows the bar, so it doesn't flash.
    // Each step then covers part of what is left to 90%: the bar slows down but
    // never stops. It steps as often as the transition in the markup takes.
    let timer = setTimeout(function step() {
      value = value ? value + (0.9 - value) * 0.15 : 0.1;
      timer = setTimeout(step, 300);
    }, 200);

    return () => {
      clearTimeout(timer);
      if (!value) return;
      value = 1;
      finishing = true;
      hide = setTimeout(() => (value = 0), 500);
    };
  });
</script>

{#if value}
  <div
    class={[
      'pointer-events-none fixed inset-x-0 top-0 z-50 h-1',
      'transition-opacity duration-200 motion-reduce:transition-none',
      finishing && 'opacity-0 delay-200',
    ]}
    aria-hidden="true"
  >
    <!-- Forced colours strip the fill, so the bar takes the theme's highlight -->
    <div
      class={[
        'h-full origin-left bg-blue forced-colors:bg-[Highlight]',
        'transition-transform duration-300 ease-out motion-reduce:transition-none',
      ]}
      style:transform="scaleX({value})"
    ></div>
  </div>
{/if}
