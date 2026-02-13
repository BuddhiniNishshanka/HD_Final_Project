<script lang="ts">
       // Layout imports
       import Header from '$lib/components/Header/Header.svelte';
       import Drawer from '$lib/components/UI/Drawer.svelte';
       import Alerts from '$lib/components/UI/Alerts.svelte';
       import ExpenseView from './views/expense.svelte';
       import RevenueView from './views/revenue.svelte';
       import { expensePieChartData, totalExpense, totalRevenue, revenuePieChartData } from '$lib/stores';
       import PieChart from '$lib/components/UI/Chart/Pie.svelte';
       import { canUndoExpense, canRedoExpense, canUndoRevenue, canRedoRevenue, undo, redo } from '$lib/history';
       import Undo from '$lib/components/UI/Button/Undo.svelte';
       import Redo from '$lib/components/UI/Button/Redo.svelte';
       import ExportBtn from '$lib/components/UI/Button/Export.svelte';
       import { exportToXml } from '$lib/utils/export';
       import pkg from 'file-saver';
       import type { UnitType } from '$lib/utils/unit_converter';
       import { unitDivisors } from '$lib/utils/unit_converter';
       import { preferences } from '$lib/stores/preferences';
       import UnitViewSelector from '$lib/components/Routes/creator/UnitSelector.svelte';
       import RevenueLimit from '$lib/components/Routes/creator/LimitToggle.svelte';

       const { saveAs } = pkg;

       // Types for setup data - using correct unit types
       type LimitUnitType = 'millions' | 'billions' | 'trillions'; // Exclude percent for limits
       
       interface SetupData {
           templateName: string;
           currency: string;
           fixedRevenue: boolean;
           revenueAmount: number;
           unitType: LimitUnitType;
           constraintAlerts: boolean;
           exceedingRevenue: boolean;
           defaultUnitView: UnitType;
       }

       // Default setup data (fallback only)
       const defaultSetupData: SetupData = {
           templateName: 'myTemplate',
           currency: 'LKR',
           fixedRevenue: true,
           revenueAmount: 1,
           unitType: 'trillions',
           constraintAlerts: true,
           exceedingRevenue: true,
           defaultUnitView: 'billions'
       };

       // Setup state variables - initialize with defaults first
       let templateName = $state(defaultSetupData.templateName);
       let currency = $state(defaultSetupData.currency);
       let fixedRevenue = $state(defaultSetupData.fixedRevenue);
       let revenueAmount = $state(defaultSetupData.revenueAmount);
       let unitType = $state(defaultSetupData.unitType);
       let constraintAlerts = $state(defaultSetupData.constraintAlerts);
       let exceedingRevenue = $state(defaultSetupData.exceedingRevenue);
       let defaultUnitView = $state(defaultSetupData.defaultUnitView);

       // Effect to update local state when preferences change
       $effect(() => {
           const currentPreferences = $preferences;
           templateName = currentPreferences.templateName || defaultSetupData.templateName;
           currency = currentPreferences.currency || defaultSetupData.currency;
           fixedRevenue = currentPreferences.fixedRevenue ?? defaultSetupData.fixedRevenue;
           revenueAmount = currentPreferences.revenueAmount || defaultSetupData.revenueAmount;
           unitType = currentPreferences.unitType?.toLowerCase() as LimitUnitType || defaultSetupData.unitType;
           constraintAlerts = currentPreferences.constraintAlerts ?? defaultSetupData.constraintAlerts;
           exceedingRevenue = currentPreferences.exceedingRevenue ?? defaultSetupData.exceedingRevenue;
           defaultUnitView = currentPreferences.unitView || defaultSetupData.defaultUnitView;
       });

       // Layout state
       let selectedView = $state('expense');
       let { children } = $props();

       // Alert state
       let showAlert_exceedingRevenue = $state(false);

       // Derived values for limit checking using the unit converter
       const limitInMillions = $derived(() => revenueAmount * unitDivisors[unitType]);
       const monitor_exceedingRevenue = $derived(fixedRevenue && constraintAlerts && exceedingRevenue);

       // Existing derived values for layout
       const currentTotal = $derived(selectedView === 'expense' ? $totalExpense : $totalRevenue);
       const currentChartData = $derived(selectedView === 'expense' ? $expensePieChartData : $revenuePieChartData);
       const currentCanUndo = $derived(selectedView === 'expense' ? $canUndoExpense : $canUndoRevenue);
       const currentCanRedo = $derived(selectedView === 'expense' ? $canRedoExpense : $canRedoRevenue);
       
       const drawerCharts = $derived(() => {
              const hasData = currentChartData && currentChartData.length > 0;
              return [
              {
                     id: 'chart-1',
                     content: PieChart,
                     size: 1,
                     props: {
                            data: currentChartData,
                            isEmpty: !hasData
                     }
              }
              ];
       });

       // Alert monitoring effect
       $effect(() => {
           showAlert_exceedingRevenue = $totalExpense > limitInMillions() && monitor_exceedingRevenue;
       });

       // Limit handlers
       function handleExceededLimit() {
           //console.log('Revenue limit exceeded!');
           // Add additional logic here if needed
       }

       function handleLimitOk() {
           //console.log('Revenue within limit');
           // Add additional logic here if needed
       }
       
       // Existing functions
       function handleExport() {
              const xmlString = exportToXml();
              const blob = new Blob([xmlString], { type: 'application/xml;charset=utf-8' });
              saveAs(blob, 'budget-template.xml');
       }
       
       function handleUnitChange(e: { unit: UnitType; previousUnit: UnitType }) {
              preferences.update(p => ({ ...p, unitView: e.unit }));
       }
       
       $effect(() => {
              const handleKeydown = (event: KeyboardEvent) => {
                     if (event.key === 's' && (event.ctrlKey || event.metaKey)) {
                            event.preventDefault();
                            handleExport();
                     }
              };
              
              window.addEventListener('keydown', handleKeydown);
              return () => {
                     window.removeEventListener('keydown', handleKeydown);
              };
       });
</script>

<!-- Alert Display - moved from first file -->
{#if showAlert_exceedingRevenue}
    <Alerts type="warning" message={"Warning! Budget Imbalanced: Expenses > Limit"} size={2}/>
{/if}

{#snippet creatorHeader()}
       <div class="header-controls">
              <div class="util-container"><ExportBtn onclick={handleExport} size={1} /></div>
              <div class="customCheckBoxHolder">
                     <input 
                     class="customCheckBoxInput" 
                     id="cCB1" 
                     type="radio" 
                     name="template-view" 
                     value="expense"
                     bind:group={selectedView}
                     checked
                     />
                     <label class="customCheckBoxWrapper" for="cCB1">
                            <div class="customCheckBox">
                                   <div class="inner">Expense</div>
                            </div>
                     </label>
                     
                     <input 
                     class="customCheckBoxInput" 
                     id="cCB2" 
                     type="radio" 
                     name="template-view"
                     value="revenue"
                     bind:group={selectedView}
                     />
                     <label class="customCheckBoxWrapper" for="cCB2">
                            <div class="customCheckBox">
                            <div class="inner">Revenue</div>
                            </div>
                     </label>
              </div>
              
              <div class="undo-redo-container">
                     <Undo onclick={() => undo(selectedView as 'expense' | 'revenue')} disabled={!currentCanUndo} size={1} />
                     <Redo onclick={() => redo(selectedView as 'expense' | 'revenue')} disabled={!currentCanRedo} size={1} />
              </div>
       </div>
{/snippet}

<Header slotHeaderCenter={creatorHeader} />
<Drawer containers={drawerCharts()} />

<div class="header-bar">
       {#if selectedView === 'expense'}
              <button type="button" class="header-clickable">Expenditure</button>
       {:else if selectedView === 'revenue'}
              <button type="button" class="header-clickable">Earning</button>
       {/if}

       <!-- Revenue Limit Component - integrated here -->
       <RevenueLimit
              {revenueAmount}
              {unitType}
              {constraintAlerts}
              {exceedingRevenue}
              {fixedRevenue}
              {handleExceededLimit}
              {handleLimitOk}
       />
       
       <UnitViewSelector 
              bind:currentUnit={$preferences.unitView}
              totalAmount={currentTotal}
              onunitchange={handleUnitChange}
       />
</div>

{#if selectedView === 'expense'}
       <ExpenseView />
{:else if selectedView === 'revenue'}
       <RevenueView />
{/if}

{@render children()}

<style>
       .hidden {
              display: none;
       }
       
       .header-controls {
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 20px;
       }
       .header-bar {
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-bottom: 1.5rem;
              padding: 1rem 2%;
              border-bottom: 1px solid #ddd;
              font-size: 1rem;
              font-weight: 500;
              color: #333;
       }

       .header-clickable {
              cursor: pointer;
              transition: color 0.2s ease;
       }

       .header-clickable:hover {
              color: #007acc;
       }
       .util-container {
              display: flex;
              gap: 8px;
              align-items: center;
       }
       
       .undo-redo-container {
              display: flex;
              gap: 8px;
              align-items: center;
       }
       
       /* From Uiverse.io by WhiteNervosa */ 
       .customCheckBoxHolder {
              margin: 5px;
              display: flex;
              justify-content: center;
       }
       
       .customCheckBox {
              width: fit-content;
              position: relative;
              overflow: hidden;
              cursor: pointer;
              user-select: none;
              padding: 2px 8px;
              background-color: #374151;
              border-radius: 0px;
              color: rgba(255, 255, 255, 0.7);
              transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
              transition-duration: 300ms;
              transition-property: color, background-color, box-shadow;
              display: flex;
              height: 32px;
              align-items: center;
              box-shadow: rgba(0, 0, 0, 0.15) 0px 2px 1px 0px inset, rgba(255, 255, 255, 0.17) 0px 1px 1px 0px;
              outline: none;
              justify-content: center;
              min-width: 55px;
       }
       
       .customCheckBox:hover {
              background-color: #2c2c2c;
              color: white;
              box-shadow: rgba(0, 0, 0, 0.23) 0px -4px 1px 0px inset, rgba(255, 255, 255, 0.17) 0px -1px 1px 0px, rgba(0, 0, 0, 0.17) 0px 2px 4px 1px;
       }
       
       .customCheckBox .inner {
              font-size: 18px;
              font-weight: 900;
              pointer-events: none;
              transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
              transition-duration: 300ms;
              transition-property: transform;
              transform: translateY(0px);
       }
       
       .customCheckBox:hover .inner {
              transform: translateY(-2px);
       }
       
       .customCheckBoxWrapper:first-of-type .customCheckBox {
              border-bottom-left-radius: 5px;
              border-top-left-radius: 5px;
              border-right: 0px;
       }
       
       .customCheckBoxWrapper:last-of-type .customCheckBox {
              border-bottom-right-radius: 5px;
              border-top-right-radius: 5px;
              border-left: 0px;
       }
       
       .customCheckBoxInput {
              display: none;
       }
       
       .customCheckBoxInput:checked + .customCheckBoxWrapper .customCheckBox {
              background-color: #8b5cf6;
              color: white;
              box-shadow: rgba(0, 0, 0, 0.23) 0px -4px 1px 0px inset, rgba(255, 255, 255, 0.17) 0px -1px 1px 0px, rgba(0, 0, 0, 0.17) 0px 2px 4px 1px;
       }
       
       .customCheckBoxInput:checked + .customCheckBoxWrapper .customCheckBox .inner {
              transform: translateY(-2px);
       }
       
       .customCheckBoxInput:checked + .customCheckBoxWrapper .customCheckBox:hover {
              background-color: #8b5cf6;
              box-shadow: rgba(0, 0, 0, 0.26) 0px -4px 1px 0px inset, rgba(255, 255, 255, 0.17) 0px -1px 1px 0px, rgba(0, 0, 0, 0.15) 0px 3px 6px 2px;
       }
       
       .customCheckBoxWrapper .customCheckBox:hover .inner {
              transform: translateY(-2px);
       }
</style>