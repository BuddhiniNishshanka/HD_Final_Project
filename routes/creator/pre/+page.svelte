<script lang="ts">
    import { onMount } from 'svelte';
    import { expenseUnits, revenueUnits } from '$lib/history';
    import { preferences } from '$lib/stores/preferences';
    import type { Preferences } from '$lib/stores/preferences';

    let templateData: any = null;
    let templateLoaded = $state(false); 
    
    // We'll use a local state variable to control rendering
    let success = $state(false);

    onMount(() => {
        const stored = sessionStorage.getItem('templateData');
        if (stored) {
            try {
                templateData = JSON.parse(stored);
                
                if (templateData && templateData.data) {
                    // Set the expense units in the store
                    if (templateData.data.expenses) {
                        expenseUnits.set(templateData.data.expenses);
                    }
                    if (templateData.data.revenues) {
                        revenueUnits.set(templateData.data.revenues);
                    }
                    
                    // Set the preferences in the store
                    if (templateData.data.preferences) {
                        preferences.set(templateData.data.preferences as Preferences);
                    }
                    
                    // Mark as successful after data is loaded
                    success = true;
                }
            } catch (e) {
                console.error("Failed to parse templateData:", e);
                // Mark as failed if parsing fails
                success = false;
            }
        } else {
            // Mark as failed if no data is found
            success = false;
        }
        
        templateLoaded = true;
    });
</script>
    
{#if templateLoaded && !success}
    <div>
        <h1>Template Data Didn't Load</h1>
        <p>Please go back and select a prebuilt template from the main page.</p>
    </div>
{/if}