export interface FiscalTemplate {
	metadata: {
		date_created: string | null;
		last_edited: string | null;
	};

	name: string | null;
	type: string | null;

	expenses: ExpenseType[];
	revenues: RevenueType[];
}

export interface ExpenseType {
	name: string | null;
	spending_units: SpendingUnit[];
}

export interface RevenueType {
	name: string | null;
	earning_units: EarningUnit[];
}

export interface SpendingUnit {
	name: string | null;
	items: { unit_name: string; estimate: number }[];
}

export interface EarningUnit {
	name: string | null;
	items: { unit_name: string; revenue_code?: string; estimate: number }[];
}
