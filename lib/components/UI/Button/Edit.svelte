<script>
  export let size = 7; // Tailwind scale (7 = 28px)
  export let className = "";
  
  // Convert Tailwind scale to pixels (multiply by 4)
  $: sizeInPx = size * 4;
</script>

<svg
  class="{className} cursor-pointer rounded-md p-1 border border-transparent
         hover:bg-blue-50 hover:border-blue-200 transition-colors duration-300"
  style="width: {sizeInPx}px; height: {sizeInPx}px;"
  fill="none"
  viewBox="0 0 24 24"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path 
    d="M15.232 5.232l3.536 3.536M4 20h4.586a1 1 0 00.707-.293l10.414-10.414a1 1 0 000-1.414l-3.586-3.586a1 1 0 00-1.414 0L4 15.586V20z"
    class="transition-all duration-300 hover:stroke-blue-500 group-hover:scale-110 group-hover:rotate-12"
  />
</svg>