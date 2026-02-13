<script lang="ts">
  import { Upload, Plus, FileText } from 'lucide-svelte';
  import { goto } from '$app/navigation';
  import Overlay from '$lib/components/Overlay.svelte';
  import ImportOverlay from '$lib/components/Routes/home/Overlay_Import.svelte';
  import TemplatesOverlay from '$lib/components/Routes/home/Overlay_Templates.svelte';
  import SetupNewTemp_Overlay from '$lib/components/Routes/home/Overlay_Setup_NewTemplate.svelte';
  import { resetHistory } from '$lib/history';
  import { importFromXml } from '$lib/utils/import';

  let { children } = $props();
  let activeOverlay: string | null = $state(null);
  let setupOverlay: SetupNewTemp_Overlay;
  let isLoading = $state(false);

  function handleImport() {
    resetHistory("expense");
	resetHistory("revenue");
    activeOverlay = 'import';
  }

  async function handleFileImport(file: File) {
    closeOverlay(); // Close the overlay immediately
    isLoading = true;

    try {
      await importFromXml(file);
      // Ensure a minimum loading time of 2 seconds
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('File imported successfully!');
      goto('/creator/file');
    } catch (error) {
      alert(`Import failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      isLoading = false;
    }
  }

  function handleCreateNew() {
    resetHistory("expense");
	resetHistory("revenue");
    setupOverlay.open();
  }

  function handleTemplates() {
    resetHistory("expense");
	resetHistory("revenue");
    activeOverlay = 'templates';
  }

  function closeOverlay() {
    activeOverlay = null;
  }
</script>

<div class="page-container">
  <div class="hero-section">
    <h1 class="main-title">Balance the National Budget!</h1>
    <p class="subtitle">Take control of fiscal policy and create a balanced budget for the nation</p>
  </div>

  <div class="actions-container">
    <div class="action-grid">
      <button class="action-card primary" onclick={handleImport}>
        <div class="icon-wrapper">
          <Upload size={18} />
        </div>
        <div class="text-content">
          <span class="action-title">Import</span>
          <span class="action-description">Upload existing budget data</span>
        </div>
      </button>

      <button class="action-card primary" onclick={handleCreateNew}>
        <div class="icon-wrapper">
          <Plus size={18} />
        </div>
        <div class="text-content">
          <span class="action-title">Create New</span>
        </div>
      </button>
    </div>

    <button class="action-card secondary full-width" onclick={handleTemplates}>
      <div class="icon-wrapper">
        <FileText size={18} />
      </div>
      <div class="text-content">
        <span class="action-title">Templates</span>
        <span class="action-description">Choose from pre-built budget scenarios</span>
      </div>
    </button>
  </div>
</div>

<Overlay isOpen={activeOverlay === 'import'} onClose={closeOverlay}>
  <ImportOverlay onFileSelected={handleFileImport} />
</Overlay>
<Overlay isOpen={activeOverlay === 'templates'} onClose={closeOverlay}>
  <TemplatesOverlay />
</Overlay>
<SetupNewTemp_Overlay bind:this={setupOverlay} />

{#if isLoading}
  <div class="loading-overlay">
    <div class="spinner"></div>
    <span>Importing...</span>
  </div>
{/if}

{@render children?.()}

<style>
  .loading-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.7);
    color: white;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  }
	.page-container {
		min-height: 80vh;
		padding: 24px 20px;
		max-width: 900px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 32px;
	}

	.hero-section {
		text-align: center;
		padding: 16px 0;
	}

	.main-title {
		font-size: clamp(2rem, 5vw, 2.75rem);
		font-weight: 800;
		color: var(--text-primary);
		margin: 0 0 24px 0;
		line-height: 1.3;
		padding: 4px 0;
		background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.subtitle {
		font-size: clamp(1rem, 2.5vw, 1.125rem);
		color: var(--text-muted);
		margin: 0;
		max-width: 600px;
		margin: 0 auto;
		line-height: 1.6;
	}

	.actions-container {
		display: flex;
		flex-direction: column;
		gap: 20px;
		align-items: center;
	}

	.action-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 20px;
		width: 100%;
		max-width: 550px;
	}

	.action-card {
		background: var(--primary-bg);
		border: 2px solid transparent;
		border-radius: 10px;
		padding: 16px 20px;
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 12px;
		cursor: pointer;
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		box-shadow: var(--shadow);
		font-family: inherit;
		text-align: left;
		position: relative;
		overflow: hidden;
	}

	.action-card::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
		opacity: 0;
		transition: opacity 0.3s ease;
		z-index: 0;
	}

	.action-card > * {
		position: relative;
		z-index: 1;
	}

	.action-card.primary {
		background: var(--secondary-bg);
		border-color: var(--border-color);
	}

	.action-card.secondary {
		background: var(--primary-bg);
		border-color: var(--border-color);
	}

	.action-card:hover {
		transform: translateY(-4px);
		box-shadow: var(--shadow-lg);
		border-color: var(--accent-color);
	}

	.action-card:hover::before {
		opacity: 0.05;
	}

	.action-card:active {
		transform: translateY(-2px);
	}

	.full-width {
		width: 100%;
		max-width: 550px;
	}

	.icon-wrapper {
		width: 36px;
		height: 36px;
		background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
		border-radius: 8px;
		display: flex;
		align-items: center;
		justify-content: center;
		color: white;
		box-shadow: 0 3px 12px rgba(99, 102, 241, 0.3);
		flex-shrink: 0;
	}

	.action-title {
		font-size: clamp(0.95rem, 2vw, 1.05rem);
		font-weight: 700;
		color: var(--text-primary);
		margin: 0 0 2px 0;
	}

	.action-description {
		font-size: clamp(0.7rem, 1.5vw, 0.8rem);
		color: var(--text-muted);
		margin: 0;
		line-height: 1.3;
	}

	.text-content {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	/* Responsive Design */
	@media (max-width: 768px) {
		.page-container {
			padding: 20px 16px;
			gap: 24px;
			min-height: 85vh;
		}

		.hero-section {
			padding: 12px 0;
		}

		.action-grid {
			grid-template-columns: 1fr;
			gap: 16px;
		}

		.action-card {
			padding: 14px 16px;
		}

		.icon-wrapper {
			width: 32px;
			height: 32px;
		}
	}

	@media (max-width: 480px) {
		.page-container {
			min-height: 90vh;
		}

		.icon-wrapper {
			width: 30px;
			height: 30px;
		}
	}
</style>