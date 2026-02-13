<script lang="ts">
  import { Redo2 } from 'lucide-svelte';
  
  interface Props {
    onclick?: () => void;
    size?: number;
    disabled?: boolean;
    class?: string;
  }
  
  let { onclick, size = 1, disabled = false, class: className = '' }: Props = $props();
  
  const baseSize = 24;
  const iconSize = baseSize * size;
  const buttonSize = (32 * size);
  const padding = (6 * size);
</script>

<button 
  {onclick} 
  {disabled} 
  class="redo-btn {className}"
  style="width: {buttonSize}px; height: {buttonSize}px; padding: {padding}px;"
>
  <Redo2 size={iconSize} />
</button>

<style>
  .redo-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--border-color, #374151);
    border-radius: 4px;
    background: var(--secondary-bg, #374151);
    color: var(--text-secondary, rgba(255, 255, 255, 0.7));
    cursor: pointer;
    transition: all 0.2s;
    box-shadow: var(--shadow, rgba(0, 0, 0, 0.15) 0px 2px 1px 0px inset, rgba(255, 255, 255, 0.17) 0px 1px 1px 0px);
  }

  .redo-btn:hover:not(:disabled) {
    background-color: var(--accent-bg, #2c2c2c);
    color: var(--text-primary, white);
    box-shadow: var(--shadow-lg, rgba(0, 0, 0, 0.23) 0px -4px 1px 0px inset, rgba(255, 255, 255, 0.17) 0px -1px 1px 0px, rgba(0, 0, 0, 0.17) 0px 2px 4px 1px);
  }

  .redo-btn:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }
</style>