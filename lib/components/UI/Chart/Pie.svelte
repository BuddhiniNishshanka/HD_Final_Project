<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { Chart } from 'chart.js/auto';
  import type { ChartConfiguration, ChartData } from 'chart.js/auto';

  interface DataItem {
    label: string;
    value: number;
    color?: string;
  }

  interface Props {
    data: DataItem[];
    size?: number;
  }

  let { data, size = 1 }: Props = $props();

  let canvas: HTMLCanvasElement;
  let chart: Chart | null = null;
  let resizeObserver: ResizeObserver | null = null;

  // Generate colors if not provided
  const generateColors = (count: number): string[] => {
    const colors = [
      '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
      '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF'
    ];
    return Array.from({ length: count }, (_, i) => colors[i % colors.length]);
  };

  function createOrUpdateChart() {
    const colors = generateColors(data.length);
    const chartData: ChartData<'pie'> = {
      labels: data.map(item => item.label),
      datasets: [{
        data: data.map(item => item.value),
        backgroundColor: data.map((item, index) => item.color || colors[index]),
        borderWidth: 2,
        borderColor: '#ffffff'
      }]
    };

    const config: ChartConfiguration<'pie'> = {
      type: 'pie',
      data: chartData,
      options: {
        responsive: true,
        maintainAspectRatio: false, // Set to false so the chart fills the container
        plugins: {
          legend: {
            position: 'right',
            labels: {
              font: {
                size: 12 * size
              },
              padding: 10 * size,
              usePointStyle: true
            }
          },
          tooltip: {
            titleFont: {
              size: 14 * size
            },
            bodyFont: {
              size: 12 * size
            }
          }
        }
      }
    };
    
    if (chart) {
        chart.data = chartData;
        if (chart.options.plugins?.legend?.labels) {
            chart.options.plugins.legend.labels.font = { size: 12 * size };
            chart.options.plugins.legend.labels.padding = 10 * size;
        }
        if (chart.options.plugins?.tooltip) {
            chart.options.plugins.tooltip.titleFont = { size: 14 * size };
            chart.options.plugins.tooltip.bodyFont = { size: 12 * size };
        }
        chart.update();
    } else {
        chart = new Chart(canvas, config);
    }
  }

  onMount(() => {
    // Add a resize observer to redraw the chart when the container resizes
    resizeObserver = new ResizeObserver(() => {
      chart?.resize();
    });
    if (canvas) {
      resizeObserver.observe(canvas.parentElement!);
    }
    createOrUpdateChart();
  });

  $effect(() => {
    if (chart) {
      createOrUpdateChart();
    }
  });

  onDestroy(() => {
    chart?.destroy();
    resizeObserver?.disconnect();
  });
</script>

<canvas bind:this={canvas} class="w-full h-full"></canvas>
