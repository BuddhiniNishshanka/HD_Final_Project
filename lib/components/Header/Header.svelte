<script lang="ts">
  import { Settings, Info } from 'lucide-svelte';
  import Overlay from '../Overlay.svelte';
  import SettingsOverlay from './Overlays/Settings.svelte';
  import InfoOverlay from './Overlays/Info.svelte';
  import type { Snippet } from 'svelte';

  let { slotHeaderCenter }: { slotHeaderCenter?: Snippet } = $props();
  
  
  let activeOverlay: string | null = $state(null);
  
  function showSettingsOverlay() {
    activeOverlay = 'settings';
  }
  
  function showInfoOverlay() {
    activeOverlay = 'info';
  }
  
  function closeOverlay() {
    activeOverlay = null;
  }
</script>

{#snippet defaultHeaderCenter()}
  <h1 class="header-title">FiscAlign</h1>
{/snippet}

<header class="header">
  <div class="header-container">
    <!-- Settings Icon - Left -->
    <button 
      onclick={showSettingsOverlay}
      class="header-button"
      aria-label="Settings"
    >
      <Settings size={24} />
    </button>
    
    <!-- Center content -->
    <div class="header-center">
      {#if slotHeaderCenter}
        {@render slotHeaderCenter()}
      {:else}
        {@render defaultHeaderCenter()}
      {/if}
    </div>
    
    <!-- Info Icon - Right -->
    <button 
      onclick={showInfoOverlay}
      class="header-button"
      aria-label="Information"
    >
      <Info size={24} />
    </button>
  </div>
</header>

<!-- Overlays -->
<Overlay isOpen={activeOverlay === 'settings'} onClose={closeOverlay}>
  <SettingsOverlay />
</Overlay>

<Overlay isOpen={activeOverlay === 'info'} onClose={closeOverlay}>
  <InfoOverlay />
</Overlay>

<style>
  .header {
    width: 100%;
    background-color: var(--primary-bg, white);
    border-bottom: 1px solid var(--border-color, #e5e7eb);
    padding: 0.75rem 1rem;
  }

  .header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
  }

  .header-button {
    padding: 0.5rem;
    border-radius: 0.5rem;
    background: transparent;
    border: none;
    cursor: pointer;
    transition: background-color 0.2s;
  }

  .header-button:hover {
    background-color: var(--accent-bg, #f3f4f6);
  }

  .header-button :global(svg) {
    color: var(--header-icon-color, #374151);
  }

  .header-center {
    flex: 1;
    text-align: center;
  }

  .header-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--text-primary, #111827);
    margin: 0;
  }
</style>