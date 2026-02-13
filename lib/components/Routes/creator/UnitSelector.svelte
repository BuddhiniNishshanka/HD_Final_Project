<script lang="ts">
  import { formatAmount, unitLabels, type UnitType } from '$lib/utils/unit_converter';
  
  // Props
  let {
    currentUnit = $bindable('millions' as UnitType),
    totalAmount = 0,
    showHeaderText = true,
    customClass = '',
    onunitchange
  }: {
    currentUnit?: UnitType;
    totalAmount?: number;
    showToggleButton?: boolean;
    showHeaderText?: boolean;
    customClass?: string;
    onunitchange?: (event: { unit: UnitType; previousUnit: UnitType }) => void;
  } = $props();
  
  // Constants
  const unitOrder: UnitType[] = ['millions', 'billions', 'trillions', 'percent'];
  
  // Computed values
  const capitalizedUnit = $derived(currentUnit.charAt(0).toUpperCase() + currentUnit.slice(1));
  const formattedTotal = $derived(formatAmount(totalAmount, totalAmount, currentUnit));
  
  // Functions
  export function toggleUnit(): void {
    const previousUnit = currentUnit;
    const currentIndex = unitOrder.indexOf(currentUnit);
    currentUnit = unitOrder[(currentIndex + 1) % unitOrder.length];
    
    onunitchange?.({
      unit: currentUnit,
      previousUnit
    });
  }
  
  export function setUnit(unit: UnitType): void {
    if (unitOrder.includes(unit)) {
      const previousUnit = currentUnit;
      currentUnit = unit;
      
      onunitchange?.({
        unit: currentUnit,
        previousUnit
      });
    }
  }
  
  // Event handlers
  function handleToggleClick(): void {
    toggleUnit();
  }
  
  function handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleUnit();
    }
  }
</script>

<div class="unit-view-selector {customClass}">
  {#if showHeaderText}
    <div
    class="total-display"
    role="button"
    tabindex="0"
    onclick={handleToggleClick}
    onkeydown={handleKeydown}
    title="Click to toggle unit"
    >
      Total: {formattedTotal} [{capitalizedUnit}]
    </div>
  {/if}
</div>

<style>
  .unit-view-selector {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.total-display {
  cursor: pointer;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background-color 0.2s ease;
  user-select: none;
  color: var(--revenue-display-text);
}

.total-display:hover,
.total-display:focus {
  background-color: var(--unit-selector-hover-bg);
  outline: none;
}

.unit-toggle-btn {
  background: var(--unit-toggle-btn-bg);
  border: 1px solid var(--unit-toggle-btn-border);
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
  color: var(--text-primary);
}

.unit-toggle-btn:hover {
  background-color: var(--unit-toggle-btn-hover-bg);
  border-color: var(--unit-toggle-btn-hover-border);
}

.unit-toggle-btn:focus {
  outline: 2px solid var(--unit-toggle-btn-focus);
  outline-offset: 2px;
}

/* Responsive design */
@media (max-width: 768px) {
  .unit-view-selector {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .total-display,
  .unit-toggle-btn {
    font-size: 0.9rem;
    padding: 0.4rem 0.8rem;
  }
}
</style>