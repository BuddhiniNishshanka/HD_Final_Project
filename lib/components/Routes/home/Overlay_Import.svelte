<script lang="ts">
    let { onFileSelected } = $props<{ onFileSelected: (file: File) => void }>();
  
    function handleFileChange(event: Event) {
        const file = (event.target as HTMLInputElement).files?.[0];
        if (file) {
            onFileSelected(file);
        }
    }
</script>

<form class="form">
    <span class="form-title">Upload your file</span>
    <p class="form-paragraph">
        File should be of XML type
    </p>
    <label for="file-input" class="drop-container">
        <span class="drop-title">Drop files here</span>
        or
        <input type="file" accept=".xml" required id="file-input" onchange={handleFileChange}>
    </label>
</form>

<style>
  .form {
    background-color: var(--primary-bg); /* Use theme variable */
    box-shadow: var(--shadow-lg); /* Use theme variable */
    border: 1px solid var(--border-color); /* Use theme variable */
    border-radius: 20px;
    text-align: center;
    font-size: 1.125rem;
    max-width: 320px;
    padding: 4%;
    margin: 4%;
  }

  .form-title {
    color: var(--text-primary); /* Use theme variable */
    font-size: 1.8rem;
    font-weight: 500;
  }

  .form-paragraph {
    margin-top: 10px;
    font-size: 0.9375rem;
    color: var(--text-secondary); /* Use theme variable */
  }

  .drop-container {
    background-color: var(--primary-bg); /* Use theme variable */
    position: relative;
    display: flex;
    gap: 10px;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 10px;
    margin-top: 2.1875rem;
    border-radius: 10px;
    border: 2px dashed var(--accent-color); /* Use theme variable */
    color: var(--text-primary); /* Use theme variable */
    cursor: pointer;
    transition: background .2s ease-in-out, border .2s ease-in-out;
  }

  .drop-container:hover {
    background: var(--accent-bg); /* Use theme variable */
    border-color: var(--accent-hover); /* Use theme variable */
  }

  .drop-container:hover .drop-title {
    color: var(--text-primary); /* Use theme variable */
  }

  .drop-title {
    color: var(--text-primary); /* Use theme variable */
    font-size: 20px;
    font-weight: bold;
    text-align: center;
    transition: color .2s ease-in-out;
  }

  #file-input {
    width: 350px;
    max-width: 100%;
    color: var(--text-primary); /* Use theme variable */
    padding: 2px;
    background: var(--primary-bg); /* Use theme variable */
    border-radius: 10px;
    border: 1px solid var(--border-color); /* Use theme variable */
  }

  #file-input::file-selector-button {
    margin-right: 20px;
    border: none;
    background: var(--accent-color); /* Use theme variable */
    padding: 10px 20px;
    border-radius: 10px;
    color: white;
    cursor: pointer;
    transition: background .2s ease-in-out;
  }

  #file-input::file-selector-button:hover {
    background: var(--accent-hover); /* Use theme variable */
  }

  /* Responsive styles */
  @media (max-width: 768px) {

    .form-title {
      font-size: 1.5rem;
    }

    .form-paragraph {
      font-size: 0.875rem;
    }

    .drop-container {
      margin-top: 1.5rem;
      padding: 8px;
    }

    .drop-title {
      font-size: 18px;
    }

    #file-input {
      width: 100%;
      padding: 1px;
    }

    #file-input::file-selector-button {
      margin-right: 10px;
      padding: 8px 15px;
    }
  }

  @media (max-width: 480px) {

    .form-title {
      font-size: 1.3rem;
    }

    .form-paragraph {
      font-size: 0.8rem;
    }

    .drop-container {
      margin-top: 1rem;
      padding: 5px;
    }

    .drop-title {
      font-size: 16px;
    }

    #file-input::file-selector-button {
      padding: 6px 12px;
    }
  }
</style>