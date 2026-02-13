<script>
  import Overlay from '$lib/components/Overlay.svelte';

  let { onSubmit } = $props();

  let isOpen = $state(false);
  let unitName = $state('');
  let amount = $state('');
  let description = $state('');

  function openForm() {
    isOpen = true;
  }

  function closeForm() {
    isOpen = false;
    unitName = '';
    amount = '';
    description = '';
  }

  function handleSubmit() {
    const trimmedName = unitName.trim();
    const parsedAmount = parseFloat(amount) || 0.0;
    const trimmedDescription = description.trim();

    if (!trimmedName) {
      document.getElementById('unitName')?.focus();
      return;
    }

    onSubmit?.({ 
      name: trimmedName, 
      amount: parsedAmount,
      description: trimmedDescription 
    });

    closeForm();
  }

  export function open() {
    openForm();
  }
</script>

<Overlay isOpen={isOpen} onClose={closeForm}>
  {#snippet children()}
    <form
      onsubmit={(e) => { e.preventDefault(); handleSubmit(); }}
      class="unit-form"
      aria-label="Unit input form"
    >
      <div class="form-group">
        <label for="unitName" class="form-label">
          Unit Name <span class="required">*</span>
        </label>
        <input
          id="unitName"
          bind:value={unitName}
          required
          class="form-input"
          placeholder="Enter unit name"
        />
      </div>

      <div class="form-group">
        <label for="amount" class="form-label">
          Amount
        </label>
        <input
          id="amount"
          type="number"
          step="0.01"
          min="0"
          bind:value={amount}
          class="form-input"
          placeholder="0.00"
        />
      </div>

      <div class="form-group">
        <label for="description" class="form-label">
          Description
        </label>
        <textarea
          id="description"
          bind:value={description}
          rows="3"
          placeholder="Optional description..."
          class="form-textarea"
        ></textarea>
      </div>

      <div class="form-actions">
        <button
          type="button"
          onclick={closeForm}
          class="btn btn-secondary"
        >
          Cancel
        </button>
        <button
          type="submit"
          class="btn btn-primary"
        >
          Submit
        </button>
      </div>
    </form>
  {/snippet}
</Overlay>

<style>
  .unit-form {
  width: 100%;
  max-width: 30rem;
  padding: 2rem;
  background: var(--form-bg);
  border: 1px solid var(--form-border);
  border-radius: 16px;
  box-shadow: var(--form-shadow);
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  position: relative;
  backdrop-filter: blur(10px);
}



.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
}

.form-label {
  font-weight: 600;
  color: var(--form-label-color);
  font-size: 0.875rem;
  letter-spacing: 0.025em;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.required {
  color: var(--form-required-color);
  font-size: 1rem;
}

.form-input,
.form-textarea {
  padding: 0.875rem 1rem;
  border: 2px solid var(--form-input-border);
  border-radius: 10px;
  font-size: 0.875rem;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  background: var(--form-input-bg);
  color: var(--form-input-text);
  backdrop-filter: blur(5px);
}

/* Autofill styles */
.form-input:-webkit-autofill,
.form-input:-webkit-autofill:hover,
.form-input:-webkit-autofill:focus,
.form-input:-webkit-autofill:active {
  -webkit-box-shadow: 0 0 0 30px var(--form-input-bg) inset !important;
  -webkit-text-fill-color: var(--form-input-text) !important;
  border-color: var(--form-input-border) !important;
  transition: background-color 5000s ease-in-out 0s;
}

.form-input:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 30px var(--form-input-bg-focus) inset !important;
  border-color: var(--form-input-border-focus) !important;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--form-input-border-focus);
  background: var(--form-input-bg-focus);
  box-shadow: var(--form-input-shadow-focus);
  transform: translateY(-1px);
}

.form-input::placeholder,
.form-textarea::placeholder {
  color: var(--form-input-placeholder);
}

.form-textarea {
  resize: vertical;
  min-height: 90px;
  font-family: inherit;
  line-height: 1.5;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1rem;
}

.btn {
  padding: 0.875rem 1.5rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  border: none;
  min-width: 100px;
  position: relative;
  overflow: hidden;
}

.btn::before {
  display: none;
}

.btn-secondary {
  background: var(--form-btn-secondary-bg);
  color: var(--form-btn-secondary-text);
  border: 2px solid var(--form-btn-secondary-border);
}

.btn-secondary:hover {
  background: var(--form-btn-secondary-hover-bg);
  border-color: var(--form-btn-secondary-border-hover);
  transform: translateY(-1px);
}

.btn-primary {
  background: var(--form-btn-primary-bg);
  color: white;
  box-shadow: var(--form-btn-primary-shadow);
  border: 2px solid transparent;
}

.btn-primary:hover {
  background: var(--form-btn-primary-hover-bg);
  transform: translateY(-2px);
  box-shadow: var(--form-btn-primary-shadow-hover);
}

.btn:active {
  transform: translateY(0);
}

/* Enhanced animations */
.unit-form {
  animation: formSlideIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes formSlideIn {
  from {
    opacity: 0;
    transform: translateY(-30px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Input focus animations */
.form-input:focus,
.form-textarea:focus {
  animation: inputFocus 0.3s ease-out;
}

@keyframes inputFocus {
  0% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-2px) scale(1.01); }
  100% { transform: translateY(-1px) scale(1); }
}

/* Responsive design */
@media (max-width: 640px) {
  .unit-form {
    max-width: calc(100vw - 2rem);
    padding: 1.5rem;
    margin: 1rem;
    border-radius: 12px;
  }

  .form-actions {
    flex-direction: column-reverse;
    gap: 0.75rem;
  }

  .btn {
    width: 100%;
    padding: 1rem 1.5rem;
  }
}
</style>