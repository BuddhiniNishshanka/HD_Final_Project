<script lang="ts">
    import ArrowDown01 from 'lucide-svelte/icons/arrow-down-0-1';
    import ArrowDown10 from 'lucide-svelte/icons/arrow-down-1-0';
    import ArrowDownUp from 'lucide-svelte/icons/arrow-down-up';
    
    // The type for the sorting mode, imported for type safety.
    import type { SortMode } from '$lib/utils/sorter';
    
    // Props received from the parent component.
    let { state, onClick, disabled = false }: {
        state: SortMode;
        onClick: () => void;
        disabled?: boolean;
    } = $props();
    
    // Use a derived value to select the correct icon based on the state.
    const SortIcon = $derived(() => {
        switch (state) {
            case 'asc':
            return ArrowDown01;
            case 'desc':
            return ArrowDown10;
            default:
            return ArrowDownUp;
        }
    });
    
    // Use a derived value for accessibility labels.
    const ariaLabel = $derived(() => {
        switch (state) {
            case 'asc':
                return 'Sort amounts descending';
            case 'desc':
                return 'Reset amount sorting';
            default:
                return 'Sort amounts ascending';
        }
    });

    const title = $derived(() => {
        switch (state) {
            case 'asc':
                return 'Currently sorted by amount (low to high). Click to sort high to low.';
            case 'desc':
                return 'Currently sorted by amount (high to low). Click to remove sorting.';
            default:
                return 'Click to sort by amount (low to high)';
        }
    });
</script>

<button
    type="button"
    class="sort-button"
    class:active={state !== 'none'}
    class:disabled
    onclick={onClick}
    {disabled}
    aria-label={ariaLabel()}
    aria-pressed={state !== 'none'}
    title={title()}
>
    <SortIcon size={16} />
</button>

<style>
    .sort-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 6px;
        border: 1px solid transparent;
        border-radius: 4px;
        background: transparent;
        color: #6b7280;
        cursor: pointer;
        transition: all 0.15s ease-in-out;
        min-width: 28px;
        min-height: 28px;
    }
    
    .sort-button:hover:not(.disabled) {
        background: #f3f4f6;
        color: #374151;
        border-color: #d1d5db;
        transform: translateY(-1px);
    }

    .sort-button:active:not(.disabled) {
        transform: translateY(0);
        background: #e5e7eb;
    }
    
    .sort-button.active {
        color: #3b82f6;
        background: #eff6ff;
        border-color: #bfdbfe;
    }

    .sort-button.active:hover:not(.disabled) {
        background: #dbeafe;
        border-color: #93c5fd;
    }
    
    .sort-button.disabled {
        cursor: not-allowed;
        opacity: 0.4;
        color: #9ca3af;
    }

    .sort-button:focus-visible {
        outline: 2px solid #3b82f6;
        outline-offset: 2px;
    }
</style>