<script lang="ts">
  export let onCreate: () => void;
</script>

<div class="create-btn_container">
  <button
    class="create-btn"
    type="button"
    on:click={onCreate}
    aria-label="Create new unit"
  >
    <div class="create-btn__sign" aria-hidden="true">+</div>
    <div class="create-btn__text">Create New Head</div>
  </button>
</div>


<style>
    .create-btn_container{
        display: flex;
        justify-content: space-evenly;

    }
    .create-btn {
        display: inline-flex;
        align-items: center;
        justify-content: flex-start;
        min-width: 45px;
        height: 45px;
        border-radius: calc(45px/2);
        border: none;
        cursor: pointer;
        position: relative;
        overflow: hidden;
        transition: all 0.3s ease;
        box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.199);
        background: linear-gradient(144deg,#af40ff,#5b42f3 50%,#00ddeb);
        padding: 0;
        white-space: nowrap;
    }

    .create-btn__sign {
        width: 45px;
        height: 45px;
        font-size: 1.5em;
        color: white;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }

    .create-btn__text {
        opacity: 0;
        width: 0;
        color: white;
        font-size: 1em;
        font-weight: 500;
        transition: all 0.3s ease;
        overflow: hidden;
        padding: 0;
    }

    .create-btn:hover {
        padding-right: 15px;
    }

    .create-btn:hover .create-btn__sign {
        width: 30px;
        padding-left: 15px;
    }

    .create-btn:hover .create-btn__text {
        opacity: 1;
        width: auto;
        padding-left: 10px;
    }

    .create-btn:active {
        transform: translate(2px, 2px);
    }

    @media (max-width: 768px) {
        .create-btn {
            height: 40px;
            min-width: 40px;
            border-radius: 20px;
        }
        
        .create-btn__sign {
            width: 40px;
            height: 40px;
            font-size: 1.3em;
        }
        
        .create-btn__text {
            font-size: 0.9em;
        }
        
        .create-btn:hover {
            padding-right: 12px;
        }
        
        .create-btn:hover .create-btn__sign {
            width: 25px;
            padding-left: 12px;
        }
    }

    @media (max-width: 480px) {
        .create-btn {
            height: 35px;
            min-width: 35px;
            border-radius: 17.5px;
        }
        
        .create-btn__sign {
            width: 35px;
            height: 35px;
            font-size: 1.2em;
        }
        
        .create-btn__text {
            font-size: 0.8em;
        }
        
        .create-btn:hover {
            padding-right: 10px;
        }
        
        .create-btn:hover .create-btn__sign {
            width: 20px;
            padding-left: 10px;
        }
        
        .create-btn:hover .create-btn__text {
            padding-left: 8px;
        }
    }
</style>