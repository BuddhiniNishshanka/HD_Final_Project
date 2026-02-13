<script lang="ts">
    interface Props {
        isOpen: boolean;
        onClose: () => void;
        children: any;
    }

    let { isOpen, onClose, children }: Props = $props();

    function handleKeydown(event: KeyboardEvent) {
        if (event.key === 'Escape' && isOpen) {
            onClose();
        }
    }

    function handleBackdropClick() {
        onClose();
    }

    function handleContentClick(event: MouseEvent) {
        event.stopPropagation();
    }
</script>

<svelte:window on:keydown={handleKeydown} />

<div
    class="overlay-backdrop"
    class:hidden={!isOpen}
    onclick={handleBackdropClick}
    onkeydown={(e) => e.key === 'Enter' && onClose()}
    tabindex="0"
    role="button"
    aria-label="Close overlay"
>
    <div
        class="overlay-content"
        onclick={handleContentClick}
        onkeydown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        tabindex="-1"
    >
        <button class="close-btn" onclick={onClose}>×</button>
        {@render children()}
    </div>
</div>

<style>
    .overlay-backdrop {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    }

    .overlay-backdrop.hidden {
        display: none;
    }

    .overlay-content {
        background: var(--primary-bg, white);
        border-radius: 8px;
        padding: 32px; /* Default padding */
        max-width: 600px;
        max-height: 80vh;
        overflow-y: auto;
        margin: 20px; /* Default margin */
        position: relative;
        box-shadow: var(--shadow-lg, 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04));
    }

    .close-btn {
        position: absolute;
        top: 0;
        right: 0;
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        color: var(--text-muted, #666);
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 4px;
        z-index: 1001;
    }

    .close-btn:hover {
        background: var(--accent-bg, #f5f5f5);
        color: var(--text-primary, #333);
    }

    /* Responsive adjustments for Overlay */
    @media (max-width: 768px) {
        .overlay-content {
            margin: 10px; /* Reduce margin on smaller screens */
            padding: 24px; /* Reduce padding for more content space */
            max-width: 90vw; /* Allow it to take more width */
        }
        .close-btn {
            top: 0;
            right: 0;
            font-size: 20px; /* Smaller button for smaller screens */
            width: 28px;
            height: 28px;
        }
    }

    @media (max-width: 480px) {
        .overlay-content {
            margin: 5px; /* Further reduce margin for very small screens */
            padding: 16px; /* Further reduce padding */
            max-height: 95vh; /* Allow it to take more height if content is tall */
        }
        .close-btn {
            top: 8px; /* Further adjust top position */
            right: 8px; /* Further adjust right position */
            font-size: 18px; /* Even smaller button */
            width: 24px;
            height: 24px;
        }
    }
</style>