<script lang=ts>
    const appVersion = "1.0b";
    const buildDate = "2025-06-30"; 
</script>


<div class="version-info">
    <div class="info-section">
		<h3 class="section-title">Version Information</h3>
		<div class="info-grid">
			<div class="info-item">
				<span class="info-label">Version:</span>
				<span class="info-value">{appVersion}</span>
			</div>
			<div class="info-item">
				<span class="info-label">Build Date:</span>
				<span class="info-value">{buildDate}</span>
			</div>
			<div class="info-item">
				<span class="info-label">Environment:</span>
				<span class="info-value">Development</span>
			</div>
		</div>
	</div>

	<div class="info-actions">
		<button class="btn-primary">View Documentation</button>
		<button class="btn-secondary">Report an Issue</button>
	</div>
</div>

<style>
    .info-section {
		margin-bottom: 24px;
	}

	.section-title {
        font-size: 1.5rem;
		font-weight: 600;
		color: var(--text-primary);
		margin-bottom: 24px;
        border-bottom: 2px solid var(--border-color);
		padding-bottom: 8px;
        text-align: center;
	}

	.info-grid {
		display: grid;
		gap: 12px;
	}

	.info-item {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 8px 0;
		border-bottom: 1px solid var(--border-color);
	}

	.info-item:last-child {
		border-bottom: none;
	}

	.info-label {
		font-size: 14px;
		color: var(--text-muted);
		font-weight: 500;
	}

	.info-value {
		font-size: 14px;
		color: var(--text-primary);
		font-weight: 600;
	}

	.info-actions {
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
		.info-actions {
			flex-direction: column;
		}
	}
</style>