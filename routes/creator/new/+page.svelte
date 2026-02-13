<!-- <script lang="ts">
    import { page } from '$app/state';
    import Alerts from '$lib/components/UI/Alerts.svelte';
    import { totalExpense } from '$lib/stores'; // <-- Import the shared store

    // Types
    type UnitType = 'Millions' | 'Billions' | 'Trillions';
    type ViewUnitType = 'Millions' | 'Billions' | 'Trillions' | 'Percentage';

    interface SetupData {
        templateName: string;
        currency: string;
        fixedRevenue: boolean;
        revenueAmount: number;
        unitType: UnitType;
        constraintAlerts: boolean;
        exceedingRevenue: boolean;
        defaultUnitView: ViewUnitType;
    }

    // Default setup data
    const defaultSetupData: SetupData = {
        templateName: 'myTemplate',
        currency: 'LKR',
        fixedRevenue: true,
        revenueAmount: 4,
        unitType: 'Trillions',
        constraintAlerts: true,
        exceedingRevenue: true,
        defaultUnitView: 'Billions'
    };

    const setupData: SetupData = (page.state as any) || defaultSetupData;

    // State variables
    let templateName = $state(setupData.templateName || defaultSetupData.templateName);
    let currency = $state(setupData.currency || defaultSetupData.currency);
    let fixedRevenue = $state(setupData.fixedRevenue ?? defaultSetupData.fixedRevenue);
    let revenueAmount = $state(setupData.revenueAmount || defaultSetupData.revenueAmount);
    let unitType = $state(setupData.unitType || defaultSetupData.unitType);
    let constraintAlerts = $state(setupData.constraintAlerts ?? defaultSetupData.constraintAlerts);
    let exceedingRevenue = $state(setupData.exceedingRevenue ?? defaultSetupData.exceedingRevenue);
    let defaultUnitView = $state(setupData.defaultUnitView || defaultSetupData.defaultUnitView);
    let localRevenueUnit = $state<UnitType>(unitType);

    // Unit conversion factors
    const unitFactors: Record<UnitType, number> = {
        'Millions': 1,
        'Billions': 1000,
        'Trillions': 1000000
    };

    // Derived values
    const limitInMillions = $derived(() => revenueAmount * unitFactors[unitType]);

    const formattedRevenue = $derived(() => {
        const baseValue = limitInMillions();
        const displayValue = baseValue / unitFactors[localRevenueUnit];
        const suffix: Record<UnitType, string> = {
            'Millions': 'M',
            'Billions': 'B',
            'Trillions': 'T'
        };
        return `${displayValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}${suffix[localRevenueUnit]}`;
    });

    // Toggle unit
    function toggleRevenueUnit(): void {
        const units: readonly UnitType[] = ['Millions', 'Billions', 'Trillions'] as const;
        const currentIndex = units.indexOf(localRevenueUnit);
        localRevenueUnit = units[(currentIndex + 1) % units.length];
    }

    function handleRevenueKeydown(event: KeyboardEvent) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            toggleRevenueUnit();
        }
    }

    // Derived state for monitoring, cleaner than a separate effect
    const monitor_exceedingRevenue = $derived(fixedRevenue && constraintAlerts && exceedingRevenue);

    let showAlert_exceedingRevenue = $state(false);

    $effect(() => {
        showAlert_exceedingRevenue = $totalExpense > limitInMillions() && monitor_exceedingRevenue;
    });

    let revenueDiv: HTMLDivElement | null = null;

    $effect(() => {
        if (fixedRevenue) {
            const headerBar = document.querySelector('.header-bar');
            if (headerBar) {
                if (!revenueDiv) {
                    revenueDiv = document.createElement('div');
                    revenueDiv.className = 'revenue-display header-clickable';
                    revenueDiv.setAttribute('role', 'button');
                    revenueDiv.setAttribute('tabindex', '0');
                    revenueDiv.style.cssText = `
                        cursor: pointer;
                        padding: 8px 12px;
                        border-radius: 4px;
                        background: rgba(0, 0, 0, 0.05);
                        border: 1px solid rgba(0, 0, 0, 0.1);
                        transition: background-color 0.2s ease;
                        user-select: none;
                        font-weight: 500;
                    `;
                    revenueDiv.addEventListener('mouseenter', () => {
                        revenueDiv!.style.backgroundColor = 'rgba(0, 0, 0, 0.1)';
                    });
                    revenueDiv.addEventListener('mouseleave', () => {
                        revenueDiv!.style.backgroundColor = 'rgba(0, 0, 0, 0.05)';
                    });
                    revenueDiv.addEventListener('click', toggleRevenueUnit);
                    revenueDiv.addEventListener('keydown', handleRevenueKeydown);

                    const unitSelector = headerBar.querySelector('.header-unit-selector');
                    if (unitSelector) {
                        headerBar.insertBefore(revenueDiv, unitSelector);
                    } else {
                        headerBar.appendChild(revenueDiv);
                    }
                }
                // Update text reactively
                revenueDiv.innerHTML = `Limit: ${formattedRevenue()}`;
                revenueDiv.setAttribute('aria-label', `Toggle limit unit display. Current: ${formattedRevenue()}`);
            }
        } else {
            if (revenueDiv && revenueDiv.isConnected) {
                revenueDiv.remove();
                revenueDiv = null;
            }
        }
    });
</script>

{#if showAlert_exceedingRevenue}
    <Alerts type="warning" message={"Warning! Budget Imbalanced: Expenses > Limit"} size={2}/>
{/if} -->