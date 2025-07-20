<script>
	import { page } from '$app/stores';
</script>

<div class="m-auto space-y-8">
	<header class="text-center">
		<h1 class="py-1 text-3xl tracking-tight">{$page.status} {$page.error.message}</h1>
	</header>
</div>
