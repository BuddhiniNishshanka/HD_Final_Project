// src/lib/utils/unit_converter.ts

export type UnitType = 'millions' | 'billions' | 'trillions' | 'percent';

export const unitDivisors: Record<UnitType, number> = {
     millions: 1,
     billions: 1_000,
     trillions: 1_000_000,
     percent: 1,
};

export const unitLabels: Record<UnitType, string> = {
     millions: 'M',
     billions: 'B',
     trillions: 'T',
     percent: '%',
};

export function formatAmount(millionsAmount: number, totalAmount: number, currentUnit: UnitType): string {
     if (currentUnit === 'percent') {
     return totalAmount > 0
          ? ((millionsAmount / totalAmount) * 100).toLocaleString(undefined, {
               minimumFractionDigits: 2,
          }) + unitLabels.percent
          : '0.00%';
     }
     return (millionsAmount / unitDivisors[currentUnit]).toLocaleString(undefined, {
     minimumFractionDigits: 2,
     }) + unitLabels[currentUnit];
}

export function convertToMillions(amount: number, unit: UnitType, totalAmount: number): number {
     const divisors: Record<UnitType, number> = {
     millions: 1,
     billions: 1_000,
     trillions: 1_000_000,
     percent: 1,
     };
     return unit === 'percent'
     ? (amount / 100) * totalAmount
     : amount * divisors[unit];
}