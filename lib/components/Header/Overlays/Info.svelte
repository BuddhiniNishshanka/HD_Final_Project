<script lang="ts">
	import { page } from '$app/stores';

	import Info_HomeContent from './Content/Info_HomeContent.svelte';
	import Info_CreatorContent from './Content/Info_CreatorContent.svelte';
</script>

<div class="info-content">
	{#if $page.url.pathname === "/"}
		<Info_HomeContent />
	{:else if $page.url.pathname === "/creator"}
		<Info_CreatorContent />
	{/if}
</div>

<!-- Styles (unchanged) -->
<style>
	.info-content {
		min-width: 450px;
	}
</style>
