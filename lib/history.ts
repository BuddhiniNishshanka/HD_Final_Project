// src/lib/history.ts
import { writable, type Writable, get } from 'svelte/store';

// --- Types ---
interface Entry {
    type: string;
    amount: number; // stored in millions internally
    description?: string;
}

export interface Unit {
    name: string;
    expanded: boolean;
    entries: Entry[];
    description?: string;
}

// --- Undo/Redo Logic Class ---
class HistoryManager<T> {
    private history: T[] = [[] as unknown as T]; // Initial empty state
    private historyIndex = 0;
    
    public canUndo = writable(false);
    public canRedo = writable(false);

    constructor(private store: Writable<T>) {
        // Subscribe to the store to automatically record new states
        this.store.subscribe(newState => {
            // Only record if the state has actually changed and is not an undo/redo action
            if (this.history[this.historyIndex] !== newState) {
                this.recordState(newState);
            }
        });
    }

    private recordState(newState: T): void {
        // If we are not at the end of history, trim the future states
        if (this.historyIndex < this.history.length - 1) {
            this.history = this.history.slice(0, this.historyIndex + 1);
        }
        this.history.push(newState);
        this.historyIndex = this.history.length - 1;
        this.updateCanState();
    }

    private updateCanState(): void {
        this.canUndo.set(this.historyIndex > 0);
        this.canRedo.set(this.historyIndex < this.history.length - 1);
    }

    public undo(): void {
        if (this.historyIndex > 0) {
            this.historyIndex--;
            this.store.set(this.history[this.historyIndex]);
            this.updateCanState();
        }
    }

    public redo(): void {
        if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            this.store.set(this.history[this.historyIndex]);
            this.updateCanState();
        }
    }

    public reset(): void {
        this.history = [get(this.store)];
        this.historyIndex = 0;
        this.updateCanState();
    }
}

// --- Public Stores & Functions ---
export const expenseUnits: Writable<Unit[]> = writable([]);
export const revenueUnits: Writable<Unit[]> = writable([]);

const expenseManager = new HistoryManager(expenseUnits);
const revenueManager = new HistoryManager(revenueUnits);

export const canUndoExpense = expenseManager.canUndo;
export const canRedoExpense = expenseManager.canRedo;
export const canUndoRevenue = revenueManager.canUndo;
export const canRedoRevenue = revenueManager.canRedo;

export function undo(type: 'expense' | 'revenue'): void {
    if (type === 'expense') {
        expenseManager.undo();
    } else {
        revenueManager.undo();
    }
}

export function redo(type: 'expense' | 'revenue'): void {
    if (type === 'expense') {
        expenseManager.redo();
    } else {
        revenueManager.redo();
    }
}

export function resetHistory(type: 'expense' | 'revenue'): void {
    if (type === 'expense') {
        expenseManager.reset();
        expenseUnits.set([]);
    } else {
        revenueManager.reset();
        revenueUnits.set([]);
    }
}