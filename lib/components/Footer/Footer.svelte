<!-- Footer.svelte -->
<script lang="ts">
	import Overlay from '../Overlay.svelte';
	import AboutOverlay from './Overlays/About.svelte';
	import ContactOverlay from './Overlays/Contact.svelte';
	import PatchOverlay from './Overlays/Patch.svelte';
	import PrivacyOverlay from './Overlays/Privacy.svelte';
	import CreditsOverlay from './Overlays/Credit.svelte';

	let activeOverlay: string | null = $state(null);

	function showOverlay(overlay: string) {
		activeOverlay = overlay;
	}

	function closeOverlay() {
		activeOverlay = null;
	}
</script>

<footer class="footer">
	<div class="footer-content">
		<div class="logo-section">
			<div class="logo-circle">
				<span class="logo-copyright">©</span>
			</div>
			<span class="logo-text">2025 FiscAlign</span>
		</div>
		
		<nav class="footer-nav">
			<button class="nav-link" onclick={() => showOverlay('about')}>About</button>
			<button class="nav-link" onclick={() => showOverlay('contact')}>Contact</button>
			<button class="nav-link" onclick={() => showOverlay('patch')}>Patch</button>
			<button class="nav-link" onclick={() => showOverlay('privacy')}>Privacy</button>
			<button class="nav-link" onclick={() => showOverlay('credits')}>Credits</button>
		</nav>
	</div>
</footer>

<!-- Overlays -->
<Overlay isOpen={activeOverlay === 'about'} onClose={closeOverlay}>
	<AboutOverlay />
</Overlay>

<Overlay isOpen={activeOverlay === 'contact'} onClose={closeOverlay}>
	<ContactOverlay />
</Overlay>

<Overlay isOpen={activeOverlay === 'patch'} onClose={closeOverlay}>
	<PatchOverlay />
</Overlay>

<Overlay isOpen={activeOverlay === 'privacy'} onClose={closeOverlay}>
	<PrivacyOverlay />
</Overlay>

<Overlay isOpen={activeOverlay === 'credits'} onClose={closeOverlay}>
	<CreditsOverlay />
</Overlay>

<style>
	.footer {
		background: var(--primary-bg);
		border-top: 2px solid var(--border-color);
		padding: 12px 0;
		z-index: 100;
		padding-inline-start: 2%;
		padding-inline-end: 2%;
	}

	.footer-content {
		display: flex;
		align-items: center;
		justify-content: space-between;
		max-width: 1200px;
		margin: 0;
		padding: 20 0;
	}

	.logo-section {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.logo-circle {
		width: 24px;
		height: 24px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--primary-bg);
	}

	.logo-copyright {
		font-size: 14px;
		font-weight: bold;
		color: var(--text-primary);
	}

	.logo-text {
		font-weight: 600;
		color: var(--text-primary);
		font-size: 14px;
	}

	.footer-nav {
		display: flex;
		gap: 32px;
	}

	.nav-link {
		background: none;
		border: none;
		color: var(--accent-color);
		text-decoration: underline;
		cursor: pointer;
		font-size: 14px;
		padding: 0;
		font-family: inherit;
		display: flex;
		align-items: center;
	}

	.nav-link:hover {
		color: var(--accent-hover);
	}

	

	/* Tablet breakpoint */
	@media (max-width: 768px) {
		.footer-nav {
			gap: 20px;
		}
		
		.nav-link {
			font-size: 13px;
		}
	}

	/* Mobile breakpoint - stack the layout */
	@media (max-width: 600px) {
		.footer {
			padding: 16px 0;
		}

		.footer-content {
			flex-direction: column;
			gap: 12px;
			align-items: center;
		}

		.footer-nav {
			gap: 24px;
			flex-wrap: wrap;
			justify-content: center;
		}

		.nav-link {
			font-size: 13px;
		}
	}

	/* Very small screens - wrap navigation links */
	@media (max-width: 480px) {
		.footer-nav {
			gap: 16px;
		}

		.nav-link {
			font-size: 12px;
		}

		.logo-text {
			font-size: 13px;
		}
	}
</style>