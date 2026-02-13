import { writable } from 'svelte/store';

export const totalExpense = writable(0);
export const totalRevenue = writable(0);

// A store to hold the data for the charts in the drawer
export const drawerCharts = writable<any[]>([]);

// Chart data
export const expensePieChartData = writable<any[]>([]);
export const revenuePieChartData = writable<any[]>([]);
