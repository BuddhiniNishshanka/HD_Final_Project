import type { UnitType } from '$lib/utils/unit_converter';

// --- Types for your application's data model ---
interface Entry {
    type: string;
    amount: number;
    description?: string;
    code?: string;
}

interface Unit {
    name: string;
    expanded: boolean;
    entries: Entry[];
    description?: string;
}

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

interface ParseResult {
    success: boolean;
    data?: {
        expenses: Unit[];
        revenues: Unit[];
        preferences: Preferences;
    };
    error?: string;
}

const defaultPreferences: Preferences = {
    unitView: 'millions',
    templateName: 'PBTemp',
    currency: 'LKR',
    fixedRevenue: false,
    revenueAmount: 4,
    unitType: 'Trillions',
    constraintAlerts: false,
    exceedingRevenue: false,
};

/**
 * Parses an XML string and transforms it into the data model required by the Svelte stores.
 * This function flattens the nested XML structure into a single list of units.
 * @param xmlString The XML content as a string.
 * @returns A ParseResult object containing the parsed data or an error.
 */
// Updated parseXMLTemplate function with proper preferences parsing

export function parseXMLTemplate(xmlString: string): ParseResult {
    try {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlString, 'application/xml');
        const parseError = xmlDoc.querySelector('parsererror');

        if (parseError) {
            throw new Error(`XML parsing error: ${parseError.textContent}`);
        }

        const fiscalign = xmlDoc.documentElement;
        if (fiscalign?.tagName.toLowerCase() !== 'fiscalign') {
            throw new Error('Invalid XML: Root element must be <fiscalign>.');
        }

        const template = fiscalign.querySelector('template');
        if (!template) {
            throw new Error('Missing <template> element');
        }

        // --- 1. Parse Preferences from <setup> section ---
        const parsedPreferences: Preferences = {
            ...defaultPreferences,
            templateName: template.getAttribute('name') || 'Imported Budget',
        };

        const setupSection = template.querySelector('setup');
        if (setupSection) {
            // Parse unit_view -> unitView (and also set unitType for consistency)
            const unitViewElem = setupSection.querySelector('unit_view');
            if (unitViewElem?.textContent) {
                const unitView = unitViewElem.textContent.toLowerCase();
                if (unitView === 'millions' || unitView === 'billions' || unitView === 'trillions') {
                    parsedPreferences.unitView = unitView as UnitType;
                    // Also set unitType to match (capitalize first letter)
                    parsedPreferences.unitType = (unitView.charAt(0).toUpperCase() + unitView.slice(1)) as 'Millions' | 'Billions' | 'Trillions';
                }
            }

            // Parse currency
            const currencyElem = setupSection.querySelector('currency');
            if (currencyElem?.textContent) {
                parsedPreferences.currency = currencyElem.textContent;
            }

            // Parse limit -> fixedRevenue and revenueAmount
            const limitElem = setupSection.querySelector('limit');
            if (limitElem) {
                const isSet = limitElem.getAttribute('isSet');
                parsedPreferences.fixedRevenue = isSet === 'true';
                
                if (parsedPreferences.fixedRevenue && limitElem.textContent) {
                    const amount = parseFloat(limitElem.textContent);
                    if (!isNaN(amount)) {
                        parsedPreferences.revenueAmount = amount;
                    }
                }
            }

            // Parse constraints -> constraintAlerts
            const constraintsElem = setupSection.querySelector('constraints');
            if (constraintsElem?.textContent) {
                parsedPreferences.constraintAlerts = constraintsElem.textContent.toLowerCase() === 'true';
            }

            // Parse exceeding_revenue
            const exceedingRevenueElem = setupSection.querySelector('exceeding_revenue');
            if (exceedingRevenueElem?.textContent) {
                parsedPreferences.exceedingRevenue = exceedingRevenueElem.textContent.toLowerCase() === 'true';
            }
        }

        // --- 2. Parse Expenses (existing logic) ---
        const expenses: Unit[] = [];
        const expenseSection = template.querySelector('expense');

        if (expenseSection) {
            const expenseTypes = expenseSection.querySelectorAll('expense_type');
            expenseTypes.forEach(expenseType => {
                const expenseTypeName = expenseType.getAttribute('name') || 'Unknown Expense Type';
                const spendingUnits = expenseType.querySelectorAll('spending_unit');
                
                spendingUnits.forEach(spendingUnit => {
                    const spendingUnitName = spendingUnit.getAttribute('name') || 'Unknown Unit';
                    const entries: Entry[] = [];
                    
                    const items = spendingUnit.querySelectorAll('item');
                    items.forEach(item => {
                        const unitNameElem = item.querySelector('unit_name');
                        const estimateElem = item.querySelector('estimate');
                        const descriptionElem = item.querySelector('description');
                        
                        const amount = parseFloat(estimateElem?.textContent || '0');
                        if (!isNaN(amount) && unitNameElem) {
                            entries.push({
                                type: unitNameElem.textContent || 'Initial Estimate',
                                amount: amount,
                                description: descriptionElem?.textContent || undefined,
                            });
                        }
                    });

                    expenses.push({
                        name: `${expenseTypeName} - ${spendingUnitName}`,
                        expanded: false,
                        entries: entries,
                    });
                });
            });
        }
        
        // --- 3. Parse Revenues (existing logic) ---
        const revenues: Unit[] = [];
        const revenueSection = template.querySelector('revenue');

        if (revenueSection) {
            const revenueTypes = revenueSection.querySelectorAll('revenue_type');
            revenueTypes.forEach(revenueType => {
                const revenueTypeName = revenueType.getAttribute('name') || 'Unknown Revenue Type';
                const earningUnits = revenueType.querySelectorAll('earning_unit');
                
                earningUnits.forEach(earningUnit => {
                    const earningUnitName = earningUnit.getAttribute('name') || 'Unknown Unit';
                    const entries: Entry[] = [];

                    const items = earningUnit.querySelectorAll('item');
                    items.forEach(item => {
                        const unitNameElem = item.querySelector('unit_name');
                        const estimateElem = item.querySelector('estimate');
                        const codeElem = item.querySelector('revenue_code');
                        
                        const amount = parseFloat(estimateElem?.textContent || '0');
                        if (!isNaN(amount) && unitNameElem) {
                            entries.push({
                                type: unitNameElem.textContent || 'Unknown Entry',
                                amount: amount,
                                code: codeElem?.textContent || undefined,
                            });
                        }
                    });

                    revenues.push({
                        name: `${revenueTypeName} - ${earningUnitName}`,
                        expanded: false,
                        entries: entries,
                    });
                });
            });
        }

        return {
            success: true,
            data: {
                expenses: expenses,
                revenues: revenues,
                preferences: parsedPreferences,
            },
        };

    } catch (error: any) {
        return { success: false, error: error.message };
    }
}