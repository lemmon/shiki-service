<script>
	let { data } = $props();
</script>

<div class="my-auto p-4">
	{#if data.highlightedHtml}
		<div class="mx-auto max-w-3xl rounded-sm bg-gray-800 p-4 text-sm leading-5">
			<!-- eslint-disable-next-line svelte/no-at-html-tags -->
			{@html data.highlightedHtml}
		</div>
	{:else}
		<p>No highlighted code to display.</p>
	{/if}
</div>

<style>
	/* You might want to import Shiki's CSS for proper theme display */
	/* For example, if using 'github-dark' theme, you'd need its styles */
	/* This is a basic example, full styling would involve more */
</style>
