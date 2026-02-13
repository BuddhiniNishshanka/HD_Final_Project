<script lang="ts">
  import { fly } from 'svelte/transition';
  import { onMount } from 'svelte';

  // --- Props & State ---
  export let initiallyOpen = false;
  export let containers: Container[] = [];

  let isOpen = initiallyOpen;
  let trayContentElement: HTMLDivElement;
  let screenWidth = 0;
  
  // ARIA & Accessibility
  const trayId = `tray-${Math.random().toString(36).substr(2, 9)}`;

  interface Container {
    id: string;
    content: any;
    size: number;
    props?: Record<string, any>;
  }

  // --- Reactive Declarations ---
  $: isEmpty = containers.length === 0;
  $: containerLayout = calculateLayout(screenWidth, containers);
  $: hasDataContainers = containers.some(c => c.content && c.props && Object.keys(c.props).length > 0);
  
  // --- Functions ---
  function toggleTray() {
    isOpen = !isOpen;
  }

  function calculateLayout(width: number, containers: Container[]) {
    if (width === 0 || containers.length === 0) {
      return { containerWidth: 300, canFitHorizontally: false, gap: 16 };
    }

    // Base container width scales with screen size
    let baseWidth = Math.max(250, Math.min(400, width * 0.25));
    
    // Responsive scaling
    if (width >= 1536) baseWidth = 380; // 2xl
    else if (width >= 1280) baseWidth = 350; // xl
    else if (width >= 1024) baseWidth = 320; // lg
    else if (width >= 768) baseWidth = 300; // md
    else if (width >= 640) baseWidth = 280; // sm
    else baseWidth = Math.min(280, width - 32); // xs with padding

    const gap = 16;
    const padding = 32; // Container padding
    const availableWidth = width - padding;
    
    // Calculate if containers can fit horizontally
    const totalWidthNeeded = (containers.length * baseWidth) + ((containers.length - 1) * gap);
    const canFitHorizontally = containers.length > 1 && totalWidthNeeded <= availableWidth;

    return {
      containerWidth: baseWidth,
      canFitHorizontally,
      gap
    };
  }

  function updateScreenWidth() {
    screenWidth = window.innerWidth;
  }

  // --- Lifecycle Hooks ---
  onMount(() => {
    updateScreenWidth();
    window.addEventListener('resize', updateScreenWidth);
    
    return () => {
      window.removeEventListener('resize', updateScreenWidth);
    };
  });
</script>

<div class="collapsible-tray">
  <button
    class="tray-toggle-button"
    on:click={toggleTray}
    aria-expanded={isOpen}
    aria-controls={trayId}
    aria-label={isOpen ? 'Collapse charts' : 'Expand charts'}
  >
    <svg
      class="tray-icon {isOpen ? 'rotated' : ''}"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
    </svg>
  </button>

  {#if isOpen}
    <div
      id={trayId}
      bind:this={trayContentElement}
      class="tray-content"
      transition:fly={{ y: -5, duration: 200 }}
    >
      {#if isEmpty || !hasDataContainers}
        <div class="tray-empty-state">
          <p>Not enough data to display charts.</p>
        </div>
      {:else}
        <div 
          class={containerLayout.canFitHorizontally ? 'tray-containers-horizontal' : 'tray-containers-vertical'}
          style="gap: {containerLayout.gap}px;"
        >
          {#each containers as container (container.id)}
            <div
              class="tray-container"
              style="
                width: {containerLayout.containerWidth}px;
                min-height: {Math.max(150, container.size * 120)}px;
              "
            >
              {#if container.content && container.props && Object.keys(container.props).length > 0}
                {#if container.props?.isEmpty}
                  <div class="tray-container-empty">
                    <p>Not enough data to display chart.</p>
                  </div>
                {:else}
                  <svelte:component this={container.content} {...container.props} />
                {/if}
              {:else}
                <div class="tray-container-empty">
                  <p>Not enough data to display chart.</p>
                </div>
              {/if}
            </div>
          {/each}
        </div>
      {/if}
    </div>
  {/if}
</div>

<style>
  /* Themed component styles */
.collapsible-tray {
  width: 100%;
  border: 1px solid var(--tray-border);
  border-radius: 0.5rem;
  box-shadow: var(--tray-shadow);
  background: var(--tray-bg);
}

.tray-toggle-button {
  width: 100%;
  padding: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--tray-button-bg);
  transition: background-color 0.2s ease;
  border-bottom: 1px solid var(--tray-button-border);
  border: none;
  cursor: pointer;
}

.tray-toggle-button:hover {
  background: var(--tray-button-hover-bg);
}

.tray-toggle-button:focus {
  outline: none;
  box-shadow: 0 0 0 2px var(--tray-button-focus);
}

.tray-icon {
  width: 1rem;
  height: 1rem;
  color: var(--tray-icon-color);
  transition: transform 0.3s ease;
}

.tray-icon.rotated {
  transform: rotate(180deg);
}

.tray-content {
  padding: 1rem;
  background: var(--tray-content-bg);
}

.tray-empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  text-align: center;
  color: var(--tray-empty-text);
}

.tray-containers-horizontal {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
}

.tray-containers-vertical {
  display: flex;
  flex-direction: column;
}

.tray-container {
  border: 1px solid var(--tray-container-border);
  border-radius: 0.5rem;
  padding: 1rem;
  background: var(--tray-container-bg);
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.tray-container:hover {
  box-shadow: var(--tray-shadow-hover);
}

.tray-container-empty {
  text-align: center;
  color: var(--tray-container-text-muted);
  font-size: 0.875rem;
}
</style>