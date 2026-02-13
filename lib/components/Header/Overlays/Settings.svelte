<!-- SettingsOverlay.svelte -->
<script lang="ts">
	import { onMount } from 'svelte';
	import { browser } from '$app/environment'; // SvelteKit specific
	
	// Default settings
	const DEFAULT_SETTINGS = {
		theme: 'light',
		autoSave: true,
		language: 'en'
	};

	let theme = $state('light');
	let autoSave = $state(true);
	let language = $state('en');

	// Load settings from localStorage
	function loadSettings() {
		if (!browser) return; // Skip during SSR
		
		try {
			const saved = localStorage.getItem('app-settings');
			if (saved) {
				const settings = JSON.parse(saved);
				theme = settings.theme || DEFAULT_SETTINGS.theme;
				autoSave = settings.autoSave ?? DEFAULT_SETTINGS.autoSave;
				language = settings.language || DEFAULT_SETTINGS.language;
			}
		} catch (error) {
			console.warn('Failed to load settings from localStorage:', error);
		}
	}

	// Save settings to localStorage
	function saveSettings() {
		if (!browser) return;
		
		const settings = {
			theme,
			autoSave,
			language
		};
		
		try {
			localStorage.setItem('app-settings', JSON.stringify(settings));
		} catch (error) {
			console.warn('Failed to save settings to localStorage:', error);
		}
	}

	onMount(() => {
		// Load saved settings first
		loadSettings();
		
		// Apply the theme (either loaded or default)
		handleThemeChange(theme);
	});

	function handleThemeChange(value: string) {
		theme = value;
		// Apply theme by setting data attribute on document
		document.documentElement.setAttribute('data-theme', value);
		
		// Also load the theme CSS file
		const link = document.getElementById('theme-stylesheet') as HTMLLinkElement;
		if (link) {
			link.href = `/src/lib/themes/${value}.css`;
		} else {
			const newLink = document.createElement('link');
			newLink.id = 'theme-stylesheet';
			newLink.rel = 'stylesheet';
			newLink.href = `/src/lib/themes/${value}.css`;
			document.head.appendChild(newLink);
		}
		
		// Save settings after change
		saveSettings();
	}

	function handleAutoSaveToggle() {
		autoSave = !autoSave;
		// Handle auto-save settings
		saveSettings();
	}

	function handleLanguageChange(value: string) {
		language = value;
		// Handle language change
		saveSettings();
	}

	function handleSaveChanges() {
		saveSettings();
		// Show confirmation or success message
		console.log('Settings saved successfully!');
	}

	function handleResetToDefaults() {
		theme = DEFAULT_SETTINGS.theme;
		autoSave = DEFAULT_SETTINGS.autoSave;
		language = DEFAULT_SETTINGS.language;
		
		handleThemeChange(theme);
		saveSettings();
		
		console.log('Settings reset to defaults!');
	}
</script>

<div class="settings-content">
	<h2 class="settings-title">Settings</h2>
	
	<div class="settings-section">
		<h3 class="section-title">Appearance</h3>
		<div class="setting-item">
			<label for="theme-select" class="setting-label">Theme</label>
			<select 
				id="theme-select"
				bind:value={theme} 
				onchange={() => handleThemeChange(theme)} 
				class="setting-select"
			>
				<option value="light">Light</option>
				<option value="dark">Dark</option>
			</select>
		</div>
	</div>

	<div class="settings-section">
		<h3 class="section-title">Preferences</h3>
		<div class="setting-item">
			<label for="auto-save-checkbox" class="setting-label">
				<input 
					id="auto-save-checkbox"
					type="checkbox" 
					bind:checked={autoSave} 
					onchange={handleAutoSaveToggle}
					class="setting-checkbox"
				>
				Auto-save changes
			</label>
		</div>
	</div>

	<div class="settings-section">
		<h3 class="section-title">Language</h3>
		<div class="setting-item">
			<select 
				id="language-select"
				bind:value={language} 
				onchange={() => handleLanguageChange(language)} 
				class="setting-select"
			>
				<option value="en">English</option>
			</select>
		</div>
	</div>

	<div class="settings-actions">
		<button class="btn-primary" onclick={handleSaveChanges}>Save Changes</button>
		<button class="btn-secondary" onclick={handleResetToDefaults}>Reset to Defaults</button>
	</div>
</div>

<style>
	.settings-content {
		min-width: 400px;
	}

	.settings-title {
		font-size: 24px;
		font-weight: 600;
		color: var(--text-primary);
		margin-bottom: 24px;
		border-bottom: 2px solid var(--border-color);
		padding-bottom: 8px;
	}

	.settings-section {
		margin-bottom: 24px;
	}

	.section-title {
		font-size: 16px;
		font-weight: 600;
		color: var(--text-secondary);
		margin-bottom: 12px;
	}

	.setting-item {
		margin-bottom: 16px;
	}

	.setting-label {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 14px;
		color: var(--text-primary);
		cursor: pointer;
	}

	.setting-select {
		padding: 8px 12px;
		border: 1px solid var(--border-color);
		border-radius: 6px;
		font-size: 14px;
		background: var(--primary-bg);
		color: var(--text-primary);
		cursor: pointer;
	}

	.setting-select:focus {
		outline: none;
		border-color: var(--accent-color);
		box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
	}

	.setting-checkbox {
		width: 16px;
		height: 16px;
		accent-color: #6366f1;
	}

	.settings-actions {
		display: flex;
		gap: 12px;
		margin-top: 32px;
		padding-top: 16px;
		border-top: 1px solid var(--border-color);
	}

	.btn-primary {
		background: var(--accent-color);
		color: white;
		border: none;
		padding: 10px 20px;
		border-radius: 6px;
		font-size: 14px;
		font-weight: 500;
		cursor: pointer;
		transition: background-color 0.2s;
	}

	.btn-primary:hover {
		background: var(--accent-hover);
	}

	.btn-secondary {
		background: var(--primary-bg);
		color: var(--text-muted);
		border: 1px solid var(--border-color);
		padding: 10px 20px;
		border-radius: 6px;
		font-size: 14px;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.2s;
	}

	.btn-secondary:hover {
		background: var(--secondary-bg);
		border-color: var(--text-secondary);
	}

	@media (max-width: 768px) {
		.settings-content {
			min-width: unset;
		}
		
		.settings-actions {
			flex-direction: column;
		}
	}
</style>