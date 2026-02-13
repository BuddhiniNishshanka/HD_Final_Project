<script lang="ts">
  import { onMount } from 'svelte';
  import { fade } from 'svelte/transition';

  type NotificationType = 'success' | 'info' | 'warning' | 'error' | 'default';

  interface Props {
    type: NotificationType;
    message?: string;
    size?: number;
    duration?: number;
    onClose?: () => void;
  }

  let {
    type,
    message,
    size = 1,
    duration = 5000,
    onClose = () => {}
  }: Props = $props();

  let visible = $state(true);
  let screenWidth = $state(1920);

  const responsiveSize = $derived(() => {
    const baseSize = Math.max(0.5, Math.min(screenWidth / 1920, 1.5));
    return size * baseSize;
  });

  const animationDuration = $derived(() => `${duration}ms`);

  const icons = {
    success: `<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.5 11.5 11 14l4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"></path>`,
    info: `<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 11h2v5m-2 0h4m-2.592-8.5h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"></path>`,
    warning: `<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 13V8m0 8h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"></path>`,
    error: `<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m15 9-6 6m0-6 6 6m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"></path>`,
    default: `<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13v-2a1 1 0 0 0-1-1h-.757l-.707-1.707.535-.536a1 1 0 0 0 0-1.414l-1.414-1.414a1 1 0 0 0-1.414 0l-.536.535L14 4.757V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v.757l-1.707.707-.536-.535a1 1 0 0 0-1.414 0L4.929 6.343a1 1 0 0 0 0 1.414l.536.536L4.757 10H4a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h.757l.707 1.707-.535.536a1 1 0 0 0 0 1.414l1.414 1.414a1 1 0 0 0 1.414 0l.536-.535 1.707.707V20a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-.757l1.707-.708.536.536a1 1 0 0 0 1.414 0l1.414-1.414a1 1 0 0 0 0-1.414l-.535-.536.707-1.707H20a1 1 0 0 0 1-1Z"></path><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"></path>`
  };

  const defaultMessages = {
    success: 'Everything went perfectly!',
    info: 'Some information for you.',
    warning: 'Proceed with caution.',
    error: 'An issue occurred.',
    default: 'A notification for you.'
  };

  function handleClose() {
    if (!visible) return;
    visible = false;
    onClose();
  }

  function updateScreenWidth() {
    screenWidth = window.innerWidth;
  }

  onMount(() => {    
    updateScreenWidth();
    window.addEventListener('resize', updateScreenWidth);

    const timer = setTimeout(() => {
      handleClose();
    }, duration);

    return () => {
      window.removeEventListener('resize', updateScreenWidth);
      clearTimeout(timer);
    };
  });
</script>

{#if visible}
  <div
    class="notification-wrapper"
    transition:fade={{ duration: 300 }}
    style:--size="{responsiveSize()}"
    style:--animation-duration="{animationDuration()}"
  >
    <div class="notification-item {type}" role="alert">
      <div class="notification-content">
        <div class="notification-icon">
          <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
            {@html icons[type] || icons.default}
          </svg>
        </div>
        <div class="notification-text">
          {message || defaultMessages[type] || defaultMessages.default}
        </div>
      </div>
      <button class="notification-close" onclick={handleClose} aria-label="Close notification">
        <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18 17.94 6M18 18 L6.06 6"></path>
        </svg>
      </button>
      <div class="notification-progress-bar"></div>
    </div>
  </div>
{/if}

<style>
  .notification-wrapper {
    position: fixed;
    top: 2%;
    left: 2%;
    z-index: 9999;
    max-width: calc(80% * var(--size));
    font-family: sans-serif;
  }

  .notification-item {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-direction: row;
    gap: calc(1em * var(--size));
    overflow: hidden;
    padding: calc(10px * var(--size)) calc(15px * var(--size));
    border-radius: calc(6px * var(--size));
    box-shadow: rgba(111, 111, 111, 0.2) 0px calc(8px * var(--size)) calc(24px * var(--size));
    background-color: #f3f3f3;
    transition: all 250ms ease;
    color: black;

    /* Background Pattern */
    --grid-color: rgba(225, 225, 225, 0.7);
    background-image: linear-gradient(
        0deg,
        transparent 23%,
        var(--grid-color) 24%,
        var(--grid-color) 25%,
        transparent 26%,
        transparent 73%,
        var(--grid-color) 74%,
        var(--grid-color) 75%,
        transparent 76%,
        transparent
      ),
      linear-gradient(
        90deg,
        transparent 23%,
        var(--grid-color) 24%,
        var(--grid-color) 25%,
        transparent 26%,
        transparent 73%,
        var(--grid-color) 74%,
        var(--grid-color) 75%,
        transparent 76%,
        transparent
      );
    background-size: calc(55px * var(--size)) calc(55px * var(--size));
  }

  .notification-item svg {
    transition: 250ms ease;
    width: calc(1em * var(--size));
    height: calc(1em * var(--size));
    color: black;
  }

  .notification-item:hover {
    transform: scale(1.01);
  }

  .notification-item:active {
    transform: scale(1.05);
  }

  .notification-close {
    padding: calc(2px * var(--size));
    border-radius: calc(5px * var(--size));
    transition: all 250ms;
    background: none;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
  }

  .notification-close:hover {
    background-color: rgba(204, 204, 204, 0.45);
  }

  .notification-close:hover svg {
    color: black;
  }

  .notification-close:active svg {
    transform: scale(1.1);
  }

  .notification-icon {
    display: flex;
    align-items: center;
  }

  .notification-content {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: calc(0.5em * var(--size));
  }

  .notification-text {
    font-size: calc(0.75em * var(--size));
    user-select: none;
    color: black;
  }

  .notification-progress-bar {
    position: absolute;
    bottom: 0;
    left: 0;
    height: calc(1px * var(--size));
    background: black;
    width: 100%;
    transform: translateX(0);
    animation: progressBar var(--animation-duration) linear forwards;
  }

  /* Type-specific styles */
  .success {
    background-color: #7dffbc;
    --grid-color: rgba(16, 185, 129, 0.25);
  }

  .success:hover {
    background-color: #5bffaa;
  }

  .info {
    background-color: #7eb8ff;
    --grid-color: rgba(59, 131, 246, 0.25);
  }

  .info:hover {
    background-color: #5ba5ff;
  }

  .warning {
    background-color: #ffe57e;
    --grid-color: rgba(245, 159, 11, 0.25);
  }

  .warning:hover {
    background-color: #ffde59;
  }

  .error {
    background-color: #ff7e7e;
    --grid-color: rgba(239, 68, 68, 0.25);
  }

  .error:hover {
    background-color: #ff5f5f;
  }

  @keyframes progressBar {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-100%);
    }
  }
</style>