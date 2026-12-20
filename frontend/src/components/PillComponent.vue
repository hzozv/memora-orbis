<template>
    <div class="pill">
        <slot></slot>
    </div>
</template>

<script>
export default {
    name: "PillComponent"
};
</script>

<style scoped>
 .pill {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        border-radius: 9999px; 
        margin-right: 1rem;
        margin-bottom: 1rem;


        background-color: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.14);
        color: #cbd5e1;

        font-size: 0.875rem;
        font-weight: 500;
        cursor: pointer;
        transition: background-color 0.2s ease, border-color 0.2s ease;
    }

    .pill:hover {
        background-color: rgba(255, 255, 255, 0.12);
        border-color: rgba(255, 255, 255, 0.25);
        color: #ffffff;
    }

    :slotted(.pill-icon) {
        width: 1rem;
        height: 1rem;
        opacity: 0.85;
    }   
</style>