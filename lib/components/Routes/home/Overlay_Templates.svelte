<script lang="ts">
    import { goto } from '$app/navigation';
    import { loadTemplate } from '$lib/components/Routes/template_manager';

    interface Template {
        id: string;
        name: string;
        description?: string;
        path: string;
    }

    interface Props {
        templates?: Template[];
    }

    let { templates = [] }: Props = $props();

    let activeTab: 'annual' | 'custom' = $state('annual');

    const defaultTemplates: Template[] = [
        { id: 'template1', name: '2025', description: '2025 Sri Lankan Budget Estimate', path: 'src/lib/data/2025.xml' },
        // { id: 'template2', name: 'Template2', description: 'Advanced annual budget template' },
        // { id: 'template3', name: 'Template3', description: 'Comprehensive annual budget template' },
        // { id: 'template4', name: 'Template4', description: 'Quarterly budget template' }
    ];

    const customTemplates: Template[] = [
        // { id: 'custom1', name: 'Custom Template 1', description: 'User-defined budget template' },
        // { id: 'custom2', name: 'Custom Template 2', description: 'Personalized budget structure' }
    ];

    const currentTemplates = $derived(
        activeTab === 'annual' ? (templates.length > 0 ? templates : defaultTemplates) : customTemplates
    );

    async function handleTemplateSelect(template: Template) {
        const result = await loadTemplate(template.path);

        if (result === -1) {
            console.error("Failed to load template.");
        } else {
            // Save to sessionStorage (survives navigation, but not a full browser close)
            sessionStorage.setItem('templateData', JSON.stringify(result));
            goto('/creator/pre');
        }
    }

    function setActiveTab(tab: 'annual' | 'custom') {
        activeTab = tab;
    }
</script>

<div class="template-selector">
    <div class="header-section">
        <div class="header-content">
            <div class="header-icon">📊</div>
            <h2 class="header-title">Select Budget Template</h2>
            <p class="header-description">Choose a template to get started with your budget planning journey.</p>
        </div>
        <div class="header-decoration"></div>
    </div>

    <div class="tab-container">
        <div class="tab-wrapper">
            <button
                class="tab-button {activeTab === 'annual' ? 'active' : ''}"
                onclick={() => setActiveTab('annual')}
            >
                <span class="tab-icon">📅</span>
                Annual Budgets
            </button>
            <button
                class="tab-button {activeTab === 'custom' ? 'active' : ''}"
                onclick={() => setActiveTab('custom')}
            >
                <span class="tab-icon">⚡</span>
                Custom
            </button>
        </div>
    </div>

    <div class="templates-container">
        <div class="template-grid">
            {#each currentTemplates as template (template.id)}
                <button
                    class="template-card"
                    onclick={() => handleTemplateSelect(template)}
                >
                    <div class="card-background"></div>
                    <div class="card-shine"></div>
                    
                    <div class="card-header">
                        <div class="template-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <div class="select-arrow">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </div>
                    </div>

                    <div class="card-content">
                        <h3 class="template-name">{template.name}</h3>
                        {#if template.description}
                            <p class="template-description">{template.description}</p>
                        {/if}
                    </div>

                    <div class="card-footer">
                        <div class="status-indicator">Ready</div>
                    </div>
                </button>
            {/each}
        </div>

        {#if currentTemplates.length === 0}
            <div class="empty-state">
                <div class="empty-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                </div>
                <h3 class="empty-title">No templates available</h3>
                <p class="empty-description">There are no {activeTab} templates to display at this time.</p>
            </div>
        {/if}
    </div>
</div>

<style>
    .template-selector {
        width: 100%;
        max-width: 1200px;
        margin: 0 auto;
        padding: 2rem;
        min-height: 600px;
    }

    .header-section {
        position: relative;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 24px;
        padding: 3rem 2rem;
        margin-bottom: 2rem;
        overflow: hidden;
        color: white;
        text-align: center;
    }

    .header-decoration {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Cpath d='M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") repeat;
        pointer-events: none;
    }

    .header-content {
        position: relative;
        z-index: 1;
    }

    .header-icon {
        font-size: 3rem;
        margin-bottom: 1rem;
        animation: float 3s ease-in-out infinite;
    }

    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
    }

    .header-title {
        font-size: 2.5rem;
        font-weight: 800;
        margin: 0 0 1rem 0;
        letter-spacing: -0.025em;
    }

    .header-description {
        font-size: 1.1rem;
        opacity: 0.9;
        margin: 0;
        font-weight: 400;
    }

    .tab-container {
        margin-bottom: 2rem;
        display: flex;
        justify-content: center;
    }

    .tab-wrapper {
        display: flex;
        background: linear-gradient(135deg, #f8fafc, #f1f5f9);
        border: 2px solid #e2e8f0;
        border-radius: 16px;
        padding: 0.5rem;
        backdrop-filter: blur(10px);
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
    }

    .tab-button {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.875rem 1.5rem;
        background: none;
        border: none;
        border-radius: 12px;
        font-weight: 600;
        font-size: 0.95rem;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        color: #64748b;
        letter-spacing: 0.025em;
    }

    .tab-button.active {
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        box-shadow: 0 4px 14px rgba(102, 126, 234, 0.4);
        transform: translateY(-1px);
    }

    .tab-button:not(.active):hover {
        background: rgba(255, 255, 255, 0.8);
        color: #475569;
        transform: translateY(-1px);
    }

    .tab-icon {
        font-size: 1.1rem;
    }

    .templates-container {
        position: relative;
    }

    .template-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
        gap: 1.5rem;
        max-height: 500px;
        overflow-y: auto;
        padding: 0.5rem;
        scrollbar-width: thin;
        scrollbar-color: rgba(102, 126, 234, 0.3) transparent;
    }

    .template-grid::-webkit-scrollbar {
        width: 8px;
    }

    .template-grid::-webkit-scrollbar-track {
        background: transparent;
        border-radius: 8px;
    }

    .template-grid::-webkit-scrollbar-thumb {
        background: linear-gradient(180deg, rgba(102, 126, 234, 0.3), rgba(118, 75, 162, 0.3));
        border-radius: 8px;
        border: 2px solid transparent;
        background-clip: padding-box;
    }

    .template-grid::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(180deg, rgba(102, 126, 234, 0.5), rgba(118, 75, 162, 0.5));
        background-clip: padding-box;
    }

    .template-card {
        position: relative;
        background: white;
        border: 2px solid #f1f5f9;
        border-radius: 20px;
        padding: 1.75rem;
        cursor: pointer;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        overflow: hidden;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    }

    .template-card:hover {
        transform: translateY(-8px) scale(1.02);
        box-shadow: 0 20px 40px rgba(102, 126, 234, 0.15);
        border-color: #667eea;
    }

    .card-background {
        position: absolute;
        inset: 0;
        background: linear-gradient(135deg, rgba(102, 126, 234, 0.02), rgba(118, 75, 162, 0.02));
        transition: all 0.4s ease;
        border-radius: 20px;
    }

    .template-card:hover .card-background {
        background: linear-gradient(135deg, rgba(102, 126, 234, 0.08), rgba(118, 75, 162, 0.08));
    }

    .card-shine {
        position: absolute;
        inset: 0;
        background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.5) 50%, transparent 70%);
        transform: translateX(-100%) skewX(-15deg);
        transition: transform 0.6s ease;
        pointer-events: none;
    }

    .template-card:hover .card-shine {
        transform: translateX(100%) skewX(-15deg);
    }

    .card-header {
        position: relative;
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.25rem;
    }

    .template-icon {
        width: 56px;
        height: 56px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        border-radius: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        box-shadow: 0 8px 24px rgba(102, 126, 234, 0.3);
        transition: all 0.3s ease;
    }

    .template-card:hover .template-icon {
        transform: rotate(5deg) scale(1.1);
        box-shadow: 0 12px 32px rgba(102, 126, 234, 0.4);
    }

    .template-icon svg {
        width: 28px;
        height: 28px;
    }

    .select-arrow {
        width: 24px;
        height: 24px;
        color: #cbd5e1;
        opacity: 0;
        transform: translateX(-8px);
        transition: all 0.3s ease;
    }

    .template-card:hover .select-arrow {
        opacity: 1;
        transform: translateX(0);
        color: #667eea;
    }

    .select-arrow svg {
        width: 100%;
        height: 100%;
    }

    .card-content {
        position: relative;
        margin-bottom: 1.5rem;
    }

    .template-name {
        font-size: 1.25rem;
        font-weight: 700;
        color: #1e293b;
        margin: 0 0 0.5rem 0;
        letter-spacing: -0.025em;
        transition: color 0.3s ease;
    }

    .template-card:hover .template-name {
        color: #667eea;
    }

    .template-description {
        font-size: 0.9rem;
        color: #64748b;
        line-height: 1.6;
        margin: 0;
    }

    .card-footer {
        position: relative;
        display: flex;
        justify-content: flex-end;
    }

    .status-indicator {
        padding: 0.25rem 0.75rem;
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        border-radius: 8px;
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        box-shadow: 0 2px 8px rgba(16, 185, 129, 0.3);
    }

    .empty-state {
        text-align: center;
        padding: 4rem 2rem;
        color: #64748b;
    }

    .empty-icon {
        width: 80px;
        height: 80px;
        background: linear-gradient(135deg, #f1f5f9, #e2e8f0);
        border-radius: 20px;
        margin: 0 auto 2rem;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #94a3b8;
    }

    .empty-icon svg {
        width: 40px;
        height: 40px;
    }

    .empty-title {
        font-size: 1.5rem;
        font-weight: 700;
        color: #475569;
        margin: 0 0 0.75rem 0;
    }

    .empty-description {
        font-size: 1rem;
        margin: 0;
        opacity: 0.8;
    }

    /* Responsive design */
    @media (max-width: 768px) {
        .template-selector {
            padding: 1rem;
        }

        .header-section {
            padding: 2rem 1.5rem;
            margin-bottom: 1.5rem;
        }

        .header-title {
            font-size: 2rem;
        }

        .header-description {
            font-size: 1rem;
        }

        .template-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
            max-height: 400px;
        }

        .template-card {
            padding: 1.5rem;
        }

        .tab-wrapper {
            width: 100%;
        }

        .tab-button {
            flex: 1;
            justify-content: center;
        }
    }

    @media (max-width: 480px) {
        .header-icon {
            font-size: 2.5rem;
        }

        .header-title {
            font-size: 1.75rem;
        }

        .tab-button {
            padding: 0.75rem 1rem;
            font-size: 0.875rem;
        }

        .template-card {
            padding: 1.25rem;
        }

        .template-icon {
            width: 48px;
            height: 48px;
        }

        .template-icon svg {
            width: 24px;
            height: 24px;
        }
    }
</style>