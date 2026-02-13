<script lang="ts">
  export let scale: number = 1;

  $: size = 50 * scale;
</script>

<button
  title="Add Sub Entry"
  class="group cursor-pointer outline-none hover:rotate-90 duration-300"
  aria-label="Add item"
  style="width: {size}px; height: {size}px; --scale: {scale};"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    style="width: {size}px; height: {size}px;"
    class="stroke-green-400 fill-none group-hover:fill-green-800 group-active:stroke-green-200 group-active:fill-green-600 group-active:duration-0 duration-300"
  >
    <path
      d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z"
      stroke-width="1.5"
      stroke-linecap="round"
    />
    <path d="M8 12H16" stroke-width="1.5" />
    <path d="M12 16V8" stroke-width="1.5" />
  </svg>
</button>



<style>
  button {
    background: none;
    padding: 0;
    border-radius: 100%;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    transition-duration: 0.3s;
  }

  button:active {
    transform: scale(0.9);
  }
</style>
