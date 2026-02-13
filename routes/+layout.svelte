<script lang="ts">
	import Header from '$lib/components/Header/Header.svelte';
	import Footer from '$lib/components/Footer/Footer.svelte';
	import { page } from '$app/state';
	import '../app.css';

	let { children } = $props();
	
	const isCreatorRoute = $derived(page.url.pathname.startsWith('/creator'));
</script>

<div class="page-wrapper">
	<div class="page-container">
		{#if !isCreatorRoute}
			<Header />
		{/if}
		<main class="main-content">
			{@render children()}	
		</main>
		<Footer />
	</div>
</div>

<style>
	.page-wrapper {
		min-height: 100vh;
		background-color: var(--page-wrapper-bg, #000);
		display: flex;
		justify-content: center;
		padding: 0 0.5%;
	}

	.page-container {
		width: 100%;
		max-width: 1200px;
		min-height: 100vh;
		background-color: var(--primary-bg, white);
		border-left: 0.05vw solid var(--page-border-color, #000);
		border-right: 0.05vw solid var(--page-border-color, #000);
		position: relative;
		display: flex;
		flex-direction: column;
	}

	/* Fixed footer positioning - no longer absolute */
	:global(.footer) {
		margin-top: auto;
		width: 100%;
		padding: 20px 16px;
	}

	:global(.footer .footer-content) {
		max-width: none !important;
		width: 100% !important;
		padding: 0 !important;
	}

	:global(.footer *) {
		padding-left: 0 !important;
		padding-right: 0 !important;
		padding-bottom: 0 !important;
	}

	.main-content {
		flex: 1;
	}

	/* Responsive adjustments */
	@media (max-width: 1240px) {
		.page-wrapper {
			padding: 0 0.375%;
		}
		
		.page-container {
			border-left: 0.0375vw solid var(--page-border-color, #000);
			border-right: 0.0375vw solid var(--page-border-color, #000);
		}
	}

	@media (max-width: 768px) {
		.page-wrapper {
			padding: 0 0.25%;
		}
		
		.page-container {
			border-left: 0.025vw solid var(--page-border-color, #000);
			border-right: 0.025vw solid var(--page-border-color, #000);
		}
	}

	@media (max-width: 480px) {
		.page-wrapper {
			padding: 0;
		}
		
		.page-container {
			border-left: none;
			border-right: none;
		}
	}
</style>