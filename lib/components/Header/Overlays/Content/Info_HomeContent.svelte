<!-- Info_HomeContent.svelte -->
<h2 class="info-title">App Info</h2>
<div class="info-content">
  <div class="info-section">
    <h3 class="section-title">About FiscAlign</h3>
    <p class="info-text">
      FiscAlign is a financial management tool designed for Sri Lanka to help
      improve the general public's understanding of fiscal planning and management.
      If you are new you can start by using pre-built templates and customize them or
      you could create one from scratch!
    </p>
  </div>

  <div class="info-section">
    <h3 class="section-title">Quick Help</h3>
    <p class="info-text">
      Need assistance? Check out our help documentation or contact support 
      through the footer links. Most common questions are answered in our 
      FAQ section.
    </p>
  </div>
</div>

<style>
  .info-title {
		font-size: 2rem;
		font-weight: 600;
		color: var(--text-primary);
		margin-bottom: 24px;
		border-bottom: 2px solid var(--border-color);
		padding-bottom: 8px;
    text-align: center;
	}
  .info-section{
    margin: 2% 0;
  }

  .section-title{
    margin: 0;
  }
  .info-text {
    font-size: 1rem;
    line-height: 1.6;
    color: var(--text-muted);
    margin: 0;
  }

</style>


