<script lang="ts">
  import { goto } from '$app/navigation';
  import Overlay from '$lib/components/Overlay.svelte';
  import { preferences } from '$lib/stores/preferences';
  import type { UnitType } from '$lib/utils/unit_converter';
  import { resetHistory } from '$lib/history';

  // Props from parent component
  let {
    templateName = $bindable('myTemplate'),
    currency = $bindable('LKR'),
    fixedRevenue = $bindable(true),
    revenueAmount = $bindable(4),
    unitType = $bindable<'Millions' | 'Billions' | 'Trillions'>('Trillions'),
    constraintAlerts = $bindable(true),
    exceedingRevenue = $bindable(true),
    defaultUnitView = $bindable<'Millions' | 'Billions' | 'Trillions' | 'Percentage'>('Billions')
  } = $props();

  let isOpen = $state(false);
  let defaultUnitView_state = $state<UnitType>('millions'); // Use a local state variable

  export function open() {
    isOpen = true;
  }

  export function close() {
    isOpen = false;
  }

  function handleCancel() {
    close();
  }

  let errorMessage = $state('');

  function handleCreateBudget() {
    // Validation
    errorMessage = '';
    
    if (!templateName.trim()) {
      errorMessage = 'Please enter a template name.';
      return;
    }
    
    if (fixedRevenue && (!revenueAmount || revenueAmount <= 0)) {
      errorMessage = 'Please enter a valid revenue amount greater than 0.';
      return;
    }

    // Update the global preferences store
    preferences.update(p => ({
      ...p, 
      unitView: defaultUnitView_state,
      templateName,
      currency,
      fixedRevenue,
      revenueAmount,
      unitType: unitType as 'Millions' | 'Billions' | 'Trillions',
      constraintAlerts,
      exceedingRevenue
    }));
    
    // Reset history for both expense and revenue to start a new blank budget
    resetHistory('expense');
    resetHistory('revenue');

    close();
    goto('/creator/new');
  }

  function handleFixedRevenueChange() {
    if (!fixedRevenue) {
      revenueAmount = 0;
    } else {
      revenueAmount = 4;
    }
  }

  function handleConstraintAlertsChange() {
    if (!constraintAlerts) {
      exceedingRevenue = false;
    }
  }
</script>

<Overlay {isOpen} onClose={close}>
    <div class="setup-container">
        <div class="setup-header">
            <div class="setup-icon">⚙️</div>
            <h2 class="setup-title">Setup Template</h2>
            <p class="setup-subtitle">Configure your budget template preferences</p>
        </div>
        
        <div class="form-section">
            <label for="template-name" class="form-label">
                Template Name
            </label>
            <input 
                id="template-name"
                type="text" 
                bind:value={templateName}
                class="form-input"
                class:error={errorMessage.includes('template name')}
                placeholder="Enter template name"
            />
        </div>

        <div class="form-section">
            <label for="currency-select" class="form-label">
                Currency
            </label>
            <select id="currency-select" bind:value={currency} class="form-select">
                <option value="LKR">Sri Lankan Rupee (LKR)</option>
            </select>
        </div>

        <div class="form-section">
            <div class="toggle-section">
                <div class="toggle-header">
                    <label class="toggle-label">
                        <input 
                            type="checkbox" 
                            bind:checked={fixedRevenue}
                            onchange={handleFixedRevenueChange}
                            class="toggle-input"
                        />
                        <span class="toggle-slider"></span>
                        <span class="toggle-text">Fixed Revenue Amount</span>
                    </label>
                    <div class="toggle-description">Set a fixed revenue target for your budget</div>
                </div>
                
                {#if !fixedRevenue}
                    <div class="warning-message">
                        <span class="warning-icon">⚠️</span>
                        It is recommended to have fixed revenue amount enabled
                    </div>
                {/if}
                
                {#if fixedRevenue}
                    <div class="nested-controls active">
                        <div class="amount-row">
                            <div class="amount-group">
                                <label for="revenue-amount" class="form-label">Amount</label>
                                <input 
                                    id="revenue-amount"
                                    type="number" 
                                    bind:value={revenueAmount}
                                    min="0"
                                    step="0.1"
                                    class="form-input amount-input"
                                    class:error={errorMessage.includes('revenue amount')}
                                    required
                                />
                            </div>
                            <div class="unit-group">
                                <label for="unit-type" class="form-label">Unit Type</label>
                                <select id="unit-type" bind:value={unitType} class="form-select unit-select">
                                    <option value="Millions">Millions</option>
                                    <option value="Billions">Billions</option>
                                    <option value="Trillions">Trillions</option>
                                </select>
                            </div>
                        </div>
                    </div>
                {:else}
                    <div class="nested-controls disabled">
                        <div class="amount-row">
                            <div class="amount-group">
                                <label for="revenue-amount-disabled" class="form-label">Amount</label>
                                <input 
                                    id="revenue-amount-disabled"
                                    type="number" 
                                    value={revenueAmount}
                                    class="form-input amount-input"
                                    disabled
                                />
                            </div>
                            <div class="unit-group">
                                <label for="unit-type-disabled" class="form-label">Unit Type</label>
                                <select id="unit-type-disabled" class="form-select unit-select" disabled>
                                    <option value="Trillions">Trillions</option>
                                </select>
                            </div>
                        </div>
                    </div>
                {/if}
            </div>
        </div>

        <div class="form-section">
            <div class="toggle-section">
                <div class="toggle-header">
                    <label class="toggle-label">
                        <input 
                            type="checkbox" 
                            bind:checked={constraintAlerts}
                            onchange={handleConstraintAlertsChange}
                            class="toggle-input"
                        />
                        <span class="toggle-slider"></span>
                        <span class="toggle-text">Constraint Alerts</span>
                    </label>
                    <div class="toggle-description">Get notified when budget constraints are violated</div>
                </div>
                
                <div class="nested-controls" class:disabled={!constraintAlerts}>
                    <label class="checkbox-label">
                        <input 
                            type="checkbox" 
                            bind:checked={exceedingRevenue}
                            disabled={!constraintAlerts}
                            class="checkbox-input"
                        />
                        <span class="checkmark"></span>
                        <span class="checkbox-text">Exceeding Revenue</span>
                    </label>
                </div>
            </div>
        </div>

        <div class="form-section">
            <label for="default-unit-view" class="form-label">
                Default Unit View
            </label>
            <select id="default-unit-view" bind:value={defaultUnitView_state} class="form-select">
                <option value="millions">Millions</option>
                <option value="billions">Billions</option>
                <option value="trillions">Trillions</option>
                <option value="percent">Percentage</option>
            </select>
        </div>

        {#if errorMessage}
            <div class="error-message">
                <span class="error-icon">❌</span>
                {errorMessage}
            </div>
        {/if}

        <div class="button-row">
            <button class="btn btn-cancel" onclick={handleCancel}>
                Cancel
            </button>
            <button class="btn btn-create" onclick={handleCreateBudget}>
                
                Create Budget
            </button>
        </div>
    </div>
</Overlay>

<style>
    .setup-container {
        width: 100%;
        max-width: 520px;
        padding: 0;
        background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
        border-radius: 20px;
        box-shadow: 
            0 25px 50px -12px rgba(0, 0, 0, 0.25),
            0 0 0 1px rgba(255, 255, 255, 0.05);
        overflow: hidden;
        animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
        }
        to {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }

    .setup-header {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 2rem;
        text-align: center;
        position: relative;
        overflow: hidden;
    }

    .setup-header::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") repeat;
        opacity: 0.3;
    }

    .setup-icon {
        font-size: 2.5rem;
        margin-bottom: 0.5rem;
    }

    .setup-title {
        font-size: 1.75rem;
        font-weight: 700;
        margin: 0 0 0.5rem 0;
        position: relative;
    }

    .setup-subtitle {
        font-size: 0.95rem;
        opacity: 0.9;
        margin: 0;
        font-weight: 400;
        position: relative;
    }

    .form-section {
        margin: 1.5rem 2rem;
    }

    .form-section:first-of-type {
        margin-top: 2rem;
    }

    .form-label {
        display: block;
        font-size: 0.9rem;
        font-weight: 600;
        color: #374151;
        margin-bottom: 0.75rem;
        letter-spacing: 0.025em;
    }

    .form-input {
        width: 100%;
        padding: 0.875rem 1rem;
        border: 2px solid #e5e7eb;
        border-radius: 12px;
        font-size: 0.9rem;
        background: #fafbfc;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        box-sizing: border-box;
    }

    .form-input:focus {
        outline: none;
        border-color: #667eea;
        background: white;
        box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
        transform: translateY(-1px);
    }

    .form-input:disabled {
        background-color: #f3f4f6;
        color: #9ca3af;
        cursor: not-allowed;
        border-color: #d1d5db;
    }

    .form-input.error {
        border-color: #ef4444;
        background-color: #fef2f2;
        box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1);
    }

    .error-message {
        background: linear-gradient(135deg, #fee2e2, #fecaca);
        color: #dc2626;
        padding: 1rem;
        border-radius: 12px;
        border: 1px solid #fca5a5;
        font-size: 0.875rem;
        margin: 1.5rem 2rem;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 500;
    }

    .error-icon {
        font-size: 1.1rem;
    }

    .form-select {
        width: 100%;
        padding: 0.875rem 1rem;
        border: 2px solid #e5e7eb;
        border-radius: 12px;
        font-size: 0.9rem;
        background: #fafbfc;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        box-sizing: border-box;
    }

    .form-select:focus {
        outline: none;
        border-color: #667eea;
        background: white;
        box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
        transform: translateY(-1px);
    }

    .form-select:disabled {
        background-color: #f3f4f6;
        color: #9ca3af;
        cursor: not-allowed;
        border-color: #d1d5db;
    }

    .toggle-section {
        background: linear-gradient(135deg, #f8fafc, #f1f5f9);
        border: 2px solid #e2e8f0;
        border-radius: 16px;
        padding: 1.25rem;
        transition: all 0.3s ease;
    }

    .toggle-section:hover {
        border-color: #cbd5e1;
        background: linear-gradient(135deg, #f1f5f9, #e2e8f0);
    }

    .toggle-header {
        margin-bottom: 0.75rem;
    }

    .toggle-label {
        display: flex;
        align-items: center;
        cursor: pointer;
        margin-bottom: 0.5rem;
    }

    .toggle-text {
        font-weight: 600;
        color: #374151;
        font-size: 0.95rem;
    }

    .toggle-description {
        font-size: 0.8rem;
        color: #64748b;
        margin-left: 3.25rem;
        font-style: italic;
    }

    .toggle-input {
        display: none;
    }

    .toggle-slider {
        position: relative;
        width: 48px;
        height: 26px;
        background: linear-gradient(135deg, #cbd5e1, #94a3b8);
        border-radius: 26px;
        margin-right: 0.75rem;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        cursor: pointer;
        box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .toggle-slider:before {
        content: '';
        position: absolute;
        top: 2px;
        left: 2px;
        width: 22px;
        height: 22px;
        background: white;
        border-radius: 50%;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
    }

    .toggle-input:checked + .toggle-slider {
        background: linear-gradient(135deg, #667eea, #764ba2);
        box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
    }

    .toggle-input:checked + .toggle-slider:before {
        transform: translateX(22px);
    }

    .nested-controls {
        margin-top: 1rem;
        padding: 1rem;
        background: rgba(255, 255, 255, 0.7);
        border-radius: 12px;
        border: 1px solid rgba(226, 232, 240, 0.8);
        transition: all 0.3s ease;
    }

    .nested-controls.active {
        background: rgba(255, 255, 255, 0.9);
        border-color: rgba(102, 126, 234, 0.2);
    }

    .nested-controls.disabled {
        opacity: 0.4;
        pointer-events: none;
        background: rgba(243, 244, 246, 0.5);
    }

    .amount-row {
        display: flex;
        gap: 1rem;
        align-items: end;
    }

    .amount-group {
        flex: 2;
    }

    .unit-group {
        flex: 1;
    }

    .warning-message {
        margin-top: 0.75rem;
        padding: 0.875rem;
        background: linear-gradient(135deg, #fef3cd, #fde68a);
        color: #92400e;
        border-radius: 10px;
        font-size: 0.875rem;
        border: 1px solid #f59e0b;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 500;
    }

    .warning-icon {
        font-size: 1.1rem;
    }

    .checkbox-label {
        display: flex;
        align-items: center;
        cursor: pointer;
        font-size: 0.875rem;
        color: #374151;
        font-weight: 500;
    }

    .checkbox-input {
        display: none;
    }

    .checkbox-text {
        user-select: none;
    }

    .checkmark {
        width: 18px;
        height: 18px;
        border: 2px solid #cbd5e1;
        border-radius: 4px;
        margin-right: 0.75rem;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        background: white;
    }

    .checkbox-input:checked + .checkmark {
        background: linear-gradient(135deg, #667eea, #764ba2);
        border-color: #667eea;
        transform: scale(1.1);
    }

    .checkbox-input:checked + .checkmark:after {
        content: '✓';
        color: white;
        font-size: 12px;
        font-weight: bold;
    }

    .checkbox-input:disabled + .checkmark {
        background-color: #f9fafb;
        border-color: #e5e7eb;
    }

    .button-row {
        display: flex;
        gap: 1rem;
        margin: 2rem;
        margin-bottom: 2rem;
    }

    .btn {
        padding: 1rem 1.5rem;
        border: none;
        border-radius: 12px;
        font-size: 0.9rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        letter-spacing: 0.025em;
    }

    .btn-cancel {
        background: linear-gradient(135deg, #f8fafc, #f1f5f9);
        color: #64748b;
        border: 2px solid #e2e8f0;
        flex: 1;
    }

    .btn-cancel:hover {
        background: linear-gradient(135deg, #f1f5f9, #e2e8f0);
        border-color: #cbd5e1;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .btn-create {
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        flex: 1.5;
        box-shadow: 0 4px 14px rgba(102, 126, 234, 0.4);
    }

    .btn-create:hover {
        background: linear-gradient(135deg, #5a67d8, #6b46c1);
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(102, 126, 234, 0.5);
    }

    .btn-icon {
        font-size: 1rem;
    }

    /* Responsive design */
    @media (max-width: 640px) {
        .setup-container {
            max-width: 95vw;
            margin: 0 10px;
        }

        .setup-header {
            padding: 1.5rem;
        }

        .setup-title {
            font-size: 1.5rem;
        }

        .form-section {
            margin: 1rem 1.5rem;
        }

        .button-row {
            margin: 1.5rem;
            flex-direction: column;
        }

        .amount-row {
            flex-direction: column;
            gap: 0.75rem;
        }

        .amount-group,
        .unit-group {
            flex: 1;
        }

        .toggle-description {
            margin-left: 0;
            margin-top: 0.25rem;
        }
    }
</style>