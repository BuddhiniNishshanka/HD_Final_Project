<script lang="ts">
  import { totalExpense } from '$lib/stores';
  import { unitDivisors, unitLabels } from '$lib/utils/unit_converter';

  // Types - using correct unit types from unit converter
  type LimitUnitType = 'millions' | 'billions' | 'trillions';

  // Props
  let { 
    revenueAmount,
    unitType,
    constraintAlerts,
    exceedingRevenue,
    fixedRevenue,
    handleExceededLimit = () => {},
    handleLimitOk = () => {}
  }: {
    revenueAmount: number;
    unitType: LimitUnitType;
    constraintAlerts: boolean;
    exceedingRevenue: boolean;
    fixedRevenue: boolean;
    handleExceededLimit?: () => void;
    handleLimitOk?: () => void;
  } = $props();

  // Local state for toggling the unit display
  let localRevenueUnit = $state<LimitUnitType>(unitType);

  // Derived values using the unit converter
  const limitInMillions = $derived(() => revenueAmount * unitDivisors[unitType]);

  const formattedRevenue = $derived(() => {
    const baseValue = limitInMillions();
    const displayValue = baseValue / unitDivisors[localRevenueUnit];
    return `${displayValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}${unitLabels[localRevenueUnit]}`;
  });

  // Toggle unit function
  function toggleRevenueUnit(): void {
    const units: readonly LimitUnitType[] = ['millions', 'billions', 'trillions'] as const;
    const currentIndex = units.indexOf(localRevenueUnit);
    localRevenueUnit = units[(currentIndex + 1) % units.length];
  }

  function handleRevenueKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleRevenueUnit();
    }
  }

  // Monitor for exceeding revenue
  const monitor_exceedingRevenue = $derived(fixedRevenue && constraintAlerts && exceedingRevenue);
  
  $effect(() => {
    if ($totalExpense > limitInMillions() && monitor_exceedingRevenue) {
      handleExceededLimit();
    } else {
      handleLimitOk();
    }
  });

  // Update local unit when unitType prop changes
  $effect(() => {
    localRevenueUnit = unitType;
  });
</script>

{#if fixedRevenue}
  <div class="revenue-display header-clickable" 
     role="button" 
     tabindex="0" 
     onclick={toggleRevenueUnit} 
     onkeydown={handleRevenueKeydown}
     aria-label="Toggle limit unit display. Current: {formattedRevenue()}"
    >
    Limit: {formattedRevenue()}
  </div>
{/if}

<style>
  .revenue-display {
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 4px;
  background: var(--revenue-display-bg);
  border: 1px solid var(--revenue-display-border);
  transition: background-color 0.2s ease;
  user-select: none;
  font-weight: 500;
  color: var(--revenue-display-text);
}

.revenue-display:hover {
  background-color: var(--revenue-display-bg-hover);
}

.revenue-display:focus {
  outline: 2px solid var(--unit-toggle-btn-focus);
  outline-offset: 2px;
}
</style>