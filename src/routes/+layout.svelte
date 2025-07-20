<script>
	import '../app.css';

	import PageLoader from './PageLoader.svelte';

	let { children } = $props();
</script>

<PageLoader />

<div class="mx-auto flex min-h-svh max-w-400 flex-col">
	{@render children()}
</div>
