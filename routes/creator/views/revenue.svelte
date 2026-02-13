<script lang="ts">
  import BtnCreateUnit from '$lib/components/UI/Button/Create.svelte';
  import UnitInfo from '$lib/components/UI/Input/Overlay_Input_Unit-Info.svelte';
  import FinancialUnit from '$lib/components/Routes/creator/FinancialUnit.svelte';
  import { totalRevenue, revenuePieChartData } from '$lib/stores';
  import { preferences } from '$lib/stores/preferences';
  import { revenueUnits } from '$lib/history';
  import { formatAmount, convertToMillions } from '$lib/utils/unit_converter';

  // --- Types ---
  interface Entry {
    type: string;
    amount: number;
    description?: string;
  }

  interface Unit {
    name: string;
    expanded: boolean;
    entries: Entry[];
    description?: string;
  }

  // --- State ---
  let unitCounter = $state(0);
  let unitInfoRef: UnitInfo;
  let subItemInfoRef: UnitInfo;
  let currentUnitIndexForSubItem = $state(-1);

  // --- Reactive Effects and Derived States ---
  $effect(() => {
    const newTotal = $revenueUnits.reduce(
      (sum, unit) => sum + unit.entries.reduce((s, e) => s + e.amount, 0),
      0
    );
    totalRevenue.set(newTotal);
  });

  const pieChartData = $derived(() => {
    const total = $totalRevenue;
    return $revenueUnits.map(unit => {
      const unitTotal = unit.entries.reduce((sum, e) => sum + e.amount, 0);
      return {
        label: unit.name,
        value: total > 0 ? (unitTotal / total) * 100 : 0
      };
    });
  });

  $effect(() => {
    revenuePieChartData.set(pieChartData());
  });

  // --- Event Handlers ---
  function createRevenueTab(data: { name: string; amount: number; description?: string }) {
    const millionsValue = convertToMillions(data.amount, $preferences.unitView, 1);
    revenueUnits.update(currentUnits => [
      ...currentUnits,
      {
        name: data.name || `New Earning ${++unitCounter}`,
        entries: [{ type: 'Initial Estimate', amount: millionsValue, description: data.description }],
        expanded: false,
        description: data.description
      }
    ]);
  }

  function addSubItem(data: { name: string; amount: number; description?: string }) {
    if (currentUnitIndexForSubItem !== -1) {
      const millionsValue = convertToMillions(data.amount, $preferences.unitView, 1);
      revenueUnits.update(currentUnits => currentUnits.map((u, idx) =>
        idx === currentUnitIndexForSubItem
          ? { ...u, entries: [...u.entries, { type: data.name, amount: millionsValue, description: data.description }] }
          : u
      ));
      currentUnitIndexForSubItem = -1;
    }
  }

  function removeUnit(index: number) {
    if (confirm(`Remove ${$revenueUnits[index].name}?`)) {
      revenueUnits.update(currentUnits => currentUnits.filter((_, idx) => idx !== index));
    }
  }

  function removeSubItem(unitIndex: number, subIndex: number) {
    if (confirm('Remove this subitem?')) {
      revenueUnits.update(currentUnits => currentUnits.map((u, idx) =>
        idx === unitIndex
          ? { ...u, entries: u.entries.filter((_, j) => j !== subIndex) }
          : u
      ));
    }
  }

  function handleAddSubItem(unitIndex: number) {
    currentUnitIndexForSubItem = unitIndex;
    subItemInfoRef.open();
  }

  function handleCreateUnit(data: { name: string; amount: number; description?: string }) {
    createRevenueTab(data);
  }
</script>

<div>
  <div class="container">
    <UnitInfo bind:this={unitInfoRef} onSubmit={handleCreateUnit} />

    <UnitInfo bind:this={subItemInfoRef} onSubmit={addSubItem} />

    {#each $revenueUnits as unit, index}
      <FinancialUnit
        name={unit.name}
        entries={unit.entries.map(e => ({
          ...e,
          formattedAmount: formatAmount(e.amount, $totalRevenue, $preferences.unitView)
        }))}
        totalAmount={unit.entries.reduce((sum, e) => sum + e.amount, 0)}
        formattedTotal={formatAmount(unit.entries.reduce((sum, e) => sum + e.amount, 0), $totalRevenue, $preferences.unitView)}
        description={unit.description}
        index={index}
        onRemoveUnit={removeUnit}
        onRemoveSubItem={removeSubItem}
        onAddSubItem={handleAddSubItem}
      />
    {/each}
  </div>
  <div class="create-btn-container">
    <BtnCreateUnit onCreate={() => unitInfoRef.open()} />
  </div>
</div>

<style>
  .create-btn-container {
    margin-bottom: 2%;
  }
  
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 1rem 5%;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-4px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
</style>