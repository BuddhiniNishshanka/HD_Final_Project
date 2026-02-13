<script lang="ts">
  import Remove from '$lib/components/UI/Button/Remove.svelte';
  import AddSubItem from '$lib/components/UI/Button/Add.svelte';
  import Edit from '$lib/components/UI/Button/Edit.svelte';
  import Description from '$lib/components/UI/Button/Description.svelte';
  
  // Enhanced types for better type safety
  interface FormattedEntry {
    type: string;
    amount: number;
    formattedAmount: string;
    description?: string;
  }
  
  // Props with better type definitions
  let {
    name,
    entries,
    totalAmount,
    formattedTotal,
    description = '',
    index,
    expanded = false,
    onRemoveUnit,
    onRemoveSubItem,
    onAddSubItem,
    onToggleExpand,
    onEditUnit,
    onEditSubItem,
    disabled = false,
    className = ''
  }: {
    name: string;
    entries: FormattedEntry[];
    totalAmount: number;
    formattedTotal: string;
    description?: string;
    index: number;
    expanded?: boolean;
    onRemoveUnit: (index: number) => void;
    onRemoveSubItem: (unitIndex: number, subIndex: number) => void;
    onAddSubItem: (unitIndex: number) => void;
    onToggleExpand?: (index: number) => void;
    onEditUnit?: (index: number) => void;
    onEditSubItem?: (unitIndex: number, subIndex: number) => void;
    disabled?: boolean;
    className?: string;
  } = $props();
  
  // Internal state with better default handling
  let isExpanded = $state(expanded);
  
  // Sync external expanded state with internal state
  $effect(() => {
    isExpanded = expanded;
  });
  
  // Computed values for better performance
  const hasEntries = $derived(entries && entries.length > 0);
  const hasDescription = $derived(description && description.trim().length > 0);
  const unitId = $derived(`unit-${index}`);
  const detailsId = $derived(`details-${index}`);
  const headingId = $derived(`heading-${index}`);
  
  // Enhanced event handlers with error handling and validation
  function handleToggleExpand(event?: Event) {
    if (disabled) return;
    
    try {
      if (onToggleExpand) {
        onToggleExpand(index);
      } else {
        isExpanded = !isExpanded;
      }
    } catch (error) {
      console.error('Error toggling expand:', error);
    }
  }
  
  function handleRemoveUnit(event?: Event) {
    if (disabled) return;
    
    event?.stopPropagation();
    try {
      onRemoveUnit(index);
    } catch (error) {
      console.error('Error removing unit:', error);
    }
  }
  
  function handleRemoveSubItem(subIndex: number, event?: Event) {
    if (disabled) return;
    
    event?.stopPropagation();
    try {
      onRemoveSubItem(index, subIndex);
    } catch (error) {
      console.error('Error removing sub-item:', error);
    }
  }
  
  function handleAddSubItem(event?: Event) {
    if (disabled) return;
    
    event?.stopPropagation();
    try {
      onAddSubItem(index);
    } catch (error) {
      console.error('Error adding sub-item:', error);
    }
  }
  
  function handleEditUnit(event?: Event) {
    if (disabled || !onEditUnit) return;
    
    event?.stopPropagation();
    try {
      onEditUnit(index);
    } catch (error) {
      console.error('Error editing unit:', error);
    }
  }
  
  function handleEditSubItem(subIndex: number, event?: Event) {
    if (disabled || !onEditSubItem) return;
    
    event?.stopPropagation();
    try {
      onEditSubItem(index, subIndex);
    } catch (error) {
      console.error('Error editing sub-item:', error);
    }
  }
  
  // Enhanced keyboard handlers with better accessibility
  function handleKeyDown(event: KeyboardEvent, action: () => void) {
    if (disabled) return;
    
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.stopPropagation();
      action();
    } else if (event.key === 'Escape') {
      // Allow escaping focus
      (event.target as HTMLElement)?.blur();
    }
  }
  
  // Animation and transition handlers
  function handleDetailsTransition(node: Element) {
    return {
      duration: 200,
      css: (t: number) => `
        opacity: ${t};
        transform: translateY(${(1 - t) * -8}px);
        max-height: ${t * 400}px;
      `
    };
  }
</script>

<div 
  class="unit-container {className}" 
  class:disabled 
  class:expanded={isExpanded}
  role="region" 
  aria-labelledby={headingId}
  id={unitId}
>
  <div class="header-wrapper">
    <button
      type="button"
      class="action-button add-button"
      class:disabled
      onclick={handleAddSubItem}
      onkeydown={(e) => handleKeyDown(e, handleAddSubItem)}
      aria-label={`Add sub-item to ${name}`}
      title="Add sub-item"
      {disabled}
    >
      <AddSubItem scale={0.6} />
    </button>

    <button
      type="button"
      class="header-button"
      class:disabled
      onclick={handleToggleExpand}
      onkeydown={(e) => handleKeyDown(e, handleToggleExpand)}
      aria-expanded={isExpanded}
      aria-controls={detailsId}
      id={headingId}
      aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${name} unit details. Total: ${formattedTotal}`}
      {disabled}
    >
      <div class="header-left">
        <div class="unit-name-section">
          <span class="unit-name" title={name}>{name}:</span>
          {#if hasEntries}
            <span class="entry-count" aria-label={`${entries.length} sub-items`}>
              ({entries.length})
            </span>
          {/if}
        </div>
      </div>
      
      <div class="header-right">
        {#if hasDescription}
          <div class="description-wrapper">
            <Description size={5} content={description} />
          </div>
        {/if}
        
        <span class="total-amount" aria-label={`Total amount: ${formattedTotal}`}>
          {formattedTotal}
        </span>
      </div>
    </button>

    <div class="header-actions">
      {#if onEditUnit}
        <button
          type="button"
          class="action-button edit-button"
          class:disabled
          onclick={handleEditUnit}
          onkeydown={(e) => handleKeyDown(e, handleEditUnit)}
          aria-label={`Edit ${name} unit`}
          title="Edit unit"
          {disabled}
        >
          <Edit size={8} />
        </button>
      {/if}
      
      <button
        type="button"
        class="action-button remove-button"
        class:disabled
        onclick={handleRemoveUnit}
        onkeydown={(e) => handleKeyDown(e, handleRemoveUnit)}
        aria-label={`Remove ${name} unit`}
        title="Remove unit"
        {disabled}
      >
        <Remove scale={0.6} />
      </button>
    </div>
  </div>

  {#if isExpanded && hasEntries}
    <div 
      class="details" 
      id={detailsId}
      role="list"
      aria-label={`Sub-items for ${name}`}
      transition:handleDetailsTransition
    >
      {#each entries as entry, subIndex (entry.type + subIndex)}
        <div class="details-item" role="listitem">
          <div class="item-left">
            <div class="sub-item-icon">
              <AddSubItem scale={0.4} />
            </div>
            <span class="sub-item-name" title={entry.type}>
              {entry.type}:
            </span>
          </div>
          
          <div class="item-right">
            {#if entry.description?.trim()}
              <div class="description-wrapper">
                <Description size={4} content={entry.description} />
              </div>
            {/if}
            
            <span 
              class="sub-item-amount" 
              aria-label={`Amount: ${entry.formattedAmount}`}
              title={`Raw amount: ${entry.amount}`}
            >
              {entry.formattedAmount}
            </span>
            
            <div class="action-buttons">
              {#if onEditSubItem}
                <button
                  type="button"
                  class="action-button edit-button small"
                  class:disabled
                  onclick={(e) => handleEditSubItem(subIndex, e)}
                  onkeydown={(e) => handleKeyDown(e, () => handleEditSubItem(subIndex))}
                  aria-label={`Edit ${entry.type} from ${name}`}
                  title="Edit sub-item"
                  {disabled}
                >
                  <Edit size={6} />
                </button>
              {/if}
              
              <button
                type="button"
                class="action-button remove-button small"
                class:disabled
                onclick={(e) => handleRemoveSubItem(subIndex, e)}
                onkeydown={(e) => handleKeyDown(e, () => handleRemoveSubItem(subIndex))}
                aria-label={`Remove ${entry.type} from ${name}`}
                title="Remove sub-item"
                {disabled}
              >
                <Remove scale={0.4} />
              </button>
            </div>
          </div>
        </div>
      {/each}
    </div>
  {:else if isExpanded && !hasEntries}
    <div class="empty-state" aria-live="polite">
      <p>No sub-items yet. Click the + button to add one.</p>
    </div>
  {/if}
</div>

<style>
.unit-container {
  /* Use theme-aware CSS custom properties */
  --border-color: var(--unit-border-color);
  --border-radius: var(--unit-border-radius);
  --shadow-light: var(--unit-shadow-light);
  --shadow-hover: var(--unit-shadow-hover);
  --bg-header: var(--unit-bg-header);
  --bg-header-hover: var(--unit-bg-header-hover);
  --bg-details: var(--unit-bg-details);
  --text-primary: var(--unit-text-primary);
  --text-secondary: var(--unit-text-secondary);
  --text-muted: var(--unit-text-muted);
  --transition: var(--unit-transition);
  --focus-color: var(--unit-focus-color);
  --danger-color: var(--unit-danger-color);
  --success-color: var(--unit-success-color);
  
  margin-bottom: 1rem;
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  box-shadow: var(--shadow-light);
  overflow: hidden;
  transition: var(--transition);
  background: var(--primary-bg);
}

.unit-container:hover {
  box-shadow: var(--shadow-hover);
  border-color: var(--border-color);
  opacity: 0.9;
}

.unit-container.expanded {
  border-color: var(--focus-color);
}

.unit-container.disabled {
  opacity: 0.6;
  pointer-events: none;
}

/* Header wrapper - contains all header elements */
.header-wrapper {
  display: flex;
  align-items: stretch;
  background-color: var(--bg-header);
}

.header-wrapper:hover {
  background-color: var(--bg-header-hover);
}

/* Header styles */
.header-button {
  flex: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: transparent;
  color: var(--text-primary);
  padding: 0.875rem 1rem;
  font-size: 1rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  text-align: left;
  transition: var(--transition);
  min-height: 60px;
}

.header-button:hover:not(.disabled),
.header-button:focus-visible {
  outline: 2px solid var(--focus-color);
  outline-offset: -2px;
}

.header-button.disabled {
  cursor: not-allowed;
}

/* Header layout */
.header-left {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
}

.header-actions {
  display: flex;
  align-items: center;
  padding: 0 0.5rem;
  gap: 0.25rem;
}

.unit-name-section {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
}

.unit-name {
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 98%;
}

.entry-count {
  color: var(--text-muted);
  font-size: 0.875rem;
  font-weight: 400;
}

.total-amount {
  font-weight: 700;
  color: var(--text-primary);
  font-size: 1.1rem;
  white-space: nowrap;
}

/* Action buttons */
.action-buttons {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.action-button {
  background: none;
  border: none;
  padding: 0.5rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: var(--transition);
  color: var(--text-secondary);
}

.action-button:hover:not(.disabled) {
  background-color: var(--unit-action-hover-bg);
  color: var(--text-primary);
}

.action-button:focus-visible {
  outline: 2px solid var(--focus-color);
  outline-offset: 2px;
}

.action-button.small {
  padding: 0.375rem;
}

.action-button.add-button:hover:not(.disabled) {
  color: var(--success-color);
}

.action-button.remove-button:hover:not(.disabled) {
  color: var(--danger-color);
}

.action-button.edit-button:hover:not(.disabled) {
  color: var(--focus-color);
}

.action-button.disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.description-wrapper {
  display: flex;
  align-items: center;
}

/* Details section */
.details {
  padding: 1rem 1.25rem;
  background-color: var(--bg-details);
  border-top: 1px solid var(--unit-details-border);
}

.details-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--unit-item-border);
}

.details-item:last-child {
  border-bottom: none;
}

.item-left,
.item-right {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.item-left {
  flex: 1;
  min-width: 0;
}

.item-right {
  flex-shrink: 0;
}

.sub-item-icon {
  color: var(--text-muted);
  opacity: 0.7;
}

.sub-item-name {
  color: var(--text-secondary);
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 150px;
}

.sub-item-amount {
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
}

/* Empty state */
.empty-state {
  padding: 2rem 1.25rem;
  text-align: center;
  color: var(--text-muted);
  background-color: var(--unit-empty-bg);
  border-top: 1px solid var(--unit-details-border);
}

.empty-state p {
  margin: 0;
  font-style: italic;
}

/* Responsive design */
@media (max-width: 768px) {
  .header-wrapper {
    flex-direction: column;
  }
  
  .header-button {
    padding: 0.75rem 1rem;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
    min-height: auto;
  }
  
  .header-right {
    align-self: flex-end;
    width: 100%;
    justify-content: space-between;
  }
  
  .header-actions {
    justify-content: flex-end;
    width: 100%;
    padding: 0.5rem 1rem;
    border-top: 1px solid var(--border-color);
  }
  
  .unit-name {
    max-width: 75%;
  }
  
  .details {
    padding: 0.75rem 1rem;
  }
  
  .details-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
  
  .item-right {
    align-self: flex-end;
    width: 100%;
    justify-content: space-between;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .unit-container {
    --border-color: var(--text-primary);
    --bg-header: var(--accent-bg);
    --bg-header-hover: var(--accent-bg);
  }
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .unit-container,
  .header-button,
  .action-button {
    transition: none;
  }
}
</style>