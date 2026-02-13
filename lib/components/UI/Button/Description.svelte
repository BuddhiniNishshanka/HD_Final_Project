<script lang="ts">
  import Overlay from '$lib/components/Overlay.svelte';
  
  let { size = 7, className = "", content = "" } = $props(); // Tailwind scale (7 = 28px)
  
  let isOverlayOpen = $state(false);
  
  // Convert Tailwind scale to pixels (multiply by 4)
  const sizeInPx = $derived(size * 4);
  
  function handleTooltipClick() {
    isOverlayOpen = true;
  }
  
  function closeOverlay() {
    isOverlayOpen = false;
  }
</script>

<div class="tooltip-container {className}">
  <div class="relative">
    <div class="group peer relative z-10 p-1">
      <svg
        class="tooltip-icon duration-500 hover:rotate-[360deg] hover:scale-110 cursor-pointer"
        style="width: {sizeInPx}px; height: {sizeInPx}px;"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        onclick={handleTooltipClick}
        onkeydown={(e) => e.key === 'Enter' && handleTooltipClick()}
        tabindex="0"
        role="button"
        aria-label="Show tooltip information"
      >
        <path
          d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22c-5.518 0-10-4.482-10-10s4.482-10 10-10 10 4.482 10 10-4.482 10-10 10zm-1-16h2v6h-2zm0 8h2v2h-2z"
        ></path>
      </svg>
    </div>
  </div>
</div>

<Overlay isOpen={isOverlayOpen} onClose={closeOverlay}>
  {#snippet children()}
    <div class="description-container">
      <div class="description-header">
        <h3 class="description-title">Description</h3>
        <div class="description-divider"></div>
      </div>
      <div class="tooltip-content">
        {content}
      </div>
    </div>
  {/snippet}
</Overlay>

<style>
  .description-container {
    max-width: 500px;
    width: 100%;
  }

  .description-header {
    margin-bottom: 16px;
  }

  .description-title {
    font-size: clamp(18px, 3vw, 22px);
    font-weight: 600;
    color: var(--text-primary, #1f2937);
    margin: 0 0 8px 0;
    letter-spacing: -0.025em;
  }

  .description-divider {
    height: 2px;
    background: linear-gradient(90deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%);
    border-radius: 1px;
    opacity: 0.8;
  }

  .tooltip-content {
    font-size: clamp(14px, 2.5vw, 16px);
    line-height: 1.6;
    color: var(--text-secondary, #4b5563);
    padding: 0;
    margin: 0;
    word-wrap: break-word;
    overflow-wrap: break-word;
    hyphens: auto;
    max-width: 100%;
    white-space: pre-wrap;
    background-color: var(--bg-secondary, #f8fafc);
    padding: 16px;
    border-radius: 8px;
    border: 1px solid var(--border-light, #e5e7eb);
  }
  
  .tooltip-icon {
    border-radius: 50%;
    outline: none;
    transition: box-shadow 0.2s ease, background-color 0.2s ease;
  }
  
  .tooltip-icon:focus {
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
    background-color: rgba(59, 130, 246, 0.1);
  }
  
  .tooltip-icon:focus:not(:focus-visible) {
    box-shadow: none;
    background-color: transparent;
  }
  
  /* Responsive adjustments */
  @media (max-width: 768px) {
    .description-title {
      font-size: clamp(16px, 4vw, 20px);
    }
    
    .tooltip-content {
      font-size: clamp(13px, 3vw, 15px);
      line-height: 1.5;
      padding: 12px;
    }
    
    .description-header {
      margin-bottom: 12px;
    }
  }
  
  @media (max-width: 480px) {
    .description-title {
      font-size: clamp(15px, 4.5vw, 18px);
    }
    
    .tooltip-content {
      font-size: clamp(12px, 3.5vw, 14px);
      line-height: 1.4;
      padding: 10px;
    }
    
    .description-header {
      margin-bottom: 10px;
    }
    
    .description-divider {
      height: 1.5px;
    }
  }
</style>