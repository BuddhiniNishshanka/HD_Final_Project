// src/lib/utils/import.ts

import { expenseUnits, revenueUnits } from '$lib/history';
import { preferences } from '$lib/stores/preferences';
import type { UnitType } from '$lib/utils/unit_converter';

// --- Types ---
interface Entry {
    type: string;
    amount: number;
    description?: string;
}

interface Unit {
    name: string;
    expanded: boolean;
    entries: Entry[];
    description?: string;
}

// Helper function to parse a section (expense or revenue) from the XML
function parseSection(xmlDoc: Document, sectionName: 'expense' | 'revenue'): Unit[] {
    const section = xmlDoc.documentElement.querySelector(sectionName);
    if (!section) {
        return [];
    }

    const newUnits: Unit[] = [];
    const unitTags = section.querySelectorAll(`${sectionName}_type`);

    unitTags.forEach(unitTag => {
        const unitName = unitTag.getAttribute('name');
        if (!unitName) return;

        const entries: Entry[] = [];
        const spendingUnits = unitTag.querySelectorAll(sectionName === 'expense' ? 'spending_unit' : 'earning_unit');

        spendingUnits.forEach(spendingUnit => {
            const items = spendingUnit.querySelectorAll('item');
            items.forEach(item => {
                const unitNameElem = item.querySelector('unit_name');
                const estimateElem = item.querySelector('estimate');
                const descriptionElem = item.querySelector('description');

                if (unitNameElem && estimateElem) {
                    const amount = parseFloat(estimateElem.textContent || '0');
                    if (!isNaN(amount)) {
                        entries.push({
                            type: unitNameElem.textContent || '',
                            amount: amount,
                            description: descriptionElem?.textContent || undefined
                        });
                    }
                }
            });
        });

        if (entries.length > 0) {
            newUnits.push({
                name: unitName,
                expanded: false,
                entries: entries,
                description: ''
            });
        }
    });

    return newUnits;
}

// Main function to import and parse an XML file
export async function importFromXml(file: File): Promise<void> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (event) => {
            if (!event.target?.result) {
                reject(new Error("Failed to read file."));
                return;
            }
            const xmlString = event.target.result as string;

            try {
                const parser = new DOMParser();
                const xmlDoc = parser.parseFromString(xmlString, "application/xml");

                const parseError = xmlDoc.getElementsByTagName('parsererror');
                if (parseError.length > 0) {
                    throw new Error("Invalid XML file format.");
                }

                const fiscalign = xmlDoc.documentElement;
                if (fiscalign?.tagName !== 'fiscalign') {
                    throw new Error("Root element must be <fiscalign>.");
                }

                // Check for required sections
                const templateSection = fiscalign.querySelector('template');
                if (!templateSection) {
                    throw new Error("The XML file must contain a <template> section.");
                }

                // Retrieve preferences and update store
                const setupSection = templateSection.querySelector('setup');
                if (setupSection) {
                    const unitViewElem = setupSection.querySelector('unit_view');
                    const currencyElem = setupSection.querySelector('currency');
                    const limitElem = setupSection.querySelector('limit');
                    const constraintsElem = setupSection.querySelector('constraints');
                    const exceedingRevenueElem = setupSection.querySelector('exceeding_revenue');

                    const isSet = limitElem?.getAttribute('isSet') === 'true';
                    const revenueAmount = isSet ? parseFloat(limitElem?.textContent || '0') : 0;

                    preferences.update(p => ({
                        ...p,
                        templateName: templateSection?.getAttribute('name') || p.templateName,
                        unitView: (unitViewElem?.textContent || p.unitView) as UnitType,
                        currency: currencyElem?.textContent || p.currency,
                        fixedRevenue: isSet,
                        revenueAmount: revenueAmount,
                        unitType: (limitElem?.getAttribute('type') || p.unitType) as 'Millions' | 'Billions' | 'Trillions',
                        constraintAlerts: constraintsElem?.textContent === 'true',
                        exceedingRevenue: exceedingRevenueElem?.textContent === 'true'
                    }));
                }

                // Parse and update both expense and revenue stores
                const newExpenseUnits = parseSection(xmlDoc, 'expense');
                expenseUnits.set(newExpenseUnits);

                const newRevenueUnits = parseSection(xmlDoc, 'revenue');
                revenueUnits.set(newRevenueUnits);
                
                resolve();

            } catch (error) {
                console.error("XML import failed:", error);
                reject(error);
            }
        };

        reader.onerror = () => {
            reject(new Error("File reading failed."));
        };

        reader.readAsText(file);
    });
}