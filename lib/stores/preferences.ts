// src/lib/stores/preferences.ts
import { writable } from 'svelte/store';
import type { Writable } from 'svelte/store';
import type { UnitType } from '$lib/utils/unit_converter';

export interface Preferences {
    unitView: UnitType;
    templateName: string;
    currency: string;
    fixedRevenue: boolean;
    revenueAmount: number;
    unitType: 'Millions' | 'Billions' | 'Trillions';
    constraintAlerts: boolean;
    exceedingRevenue: boolean;
}

export const preferences: Writable<Preferences> = writable({
    unitView: 'millions',
    templateName: 'My Budget',
    currency: 'LKR',
    fixedRevenue: true,
    revenueAmount: 4,
    unitType: 'Trillions',
    constraintAlerts: true,
    exceedingRevenue: true,
});