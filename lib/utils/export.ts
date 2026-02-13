// src/lib/utils/export.ts

import { expenseUnits, revenueUnits } from '$lib/history';
import { preferences } from '$lib/stores/preferences';
import { get } from 'svelte/store';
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

// Helper function to create an XML element with optional attributes and children
function createElement(tagName: string, attributes: Record<string, string> = {}, children: (string | Node)[] = []): Node {
    const doc = document.implementation.createDocument(null, null, null);
    const element = doc.createElement(tagName);
    for (const key in attributes) {
        element.setAttribute(key, attributes[key]);
    }
    // The fix: We ensure an empty text node is added if no children are provided.
    if (children.length === 0) {
        element.appendChild(doc.createTextNode(''));
    } else {
        children.forEach(child => {
            if (typeof child === 'string') {
                element.appendChild(doc.createTextNode(child));
            } else {
                element.appendChild(child);
            }
        });
    }
    return element;
}

// Function to create XML section for either expense or revenue
function createSection(doc: XMLDocument, tagName: string, units: Unit[]): Node {
    const section = doc.createElement(tagName);
    units.forEach((unit: Unit) => {
        const unitType = createElement(tagName === 'expense' ? 'expense_type' : 'revenue_type', { name: unit.name });
        section.appendChild(unitType);

        const spendingUnit = createElement(tagName === 'expense' ? 'spending_unit' : 'earning_unit', { name: unit.name });
        unitType.appendChild(spendingUnit);

        unit.entries.forEach((entry: Entry) => {
            const item = createElement('item');
            spendingUnit.appendChild(item);

            item.appendChild(createElement('unit_name', {}, [entry.type]));
            item.appendChild(createElement('estimate', {}, [(entry.amount).toString()]));
            if (entry.description) {
                item.appendChild(createElement('description', {}, [entry.description]));
            }
        });
    });
    return section;
}

// Main function to export the application state to an XML string
export function exportToXml(): string {
    const doc = document.implementation.createDocument(null, null, null);
    const fiscalign = doc.createElement('fiscalign');
    doc.appendChild(fiscalign);

    const metadata = createElement('metadata', {}, [
        createElement('date_created', {}, [new Date().toISOString()]),
        createElement('last_edited', {}, [new Date().toISOString()])
    ]);
    fiscalign.appendChild(metadata);

    const userPrefs = get(preferences);

    const template = createElement('template', {
        name: userPrefs.templateName,
        type: 'bi-directional' // Updated to reflect both expense and revenue
    });
    fiscalign.appendChild(template);

    const setup = createElement('setup');
    setup.appendChild(createElement('unit_view', {}, [userPrefs.unitView]));
    setup.appendChild(createElement('currency', {}, [userPrefs.currency || '']));
    
    if (userPrefs.fixedRevenue) {
        setup.appendChild(createElement('limit', { isSet: 'true', type: userPrefs.unitType || '' }, [String(userPrefs.revenueAmount)]));
    } else {
        setup.appendChild(createElement('limit', { isSet: 'false' }));
    }
    
    setup.appendChild(createElement('constraints', {}, [userPrefs.constraintAlerts ? 'true' : 'false']));
    setup.appendChild(createElement('exceeding_revenue', {}, [userPrefs.exceedingRevenue ? 'true' : 'false']));
    template.appendChild(setup);

    const currentExpenseUnits = get(expenseUnits);
    const expenseSection = createSection(doc, 'expense', currentExpenseUnits);
    template.appendChild(expenseSection);

    const currentRevenueUnits = get(revenueUnits);
    const revenueSection = createSection(doc, 'revenue', currentRevenueUnits);
    template.appendChild(revenueSection);

    const serializer = new XMLSerializer();
    return serializer.serializeToString(doc);
}