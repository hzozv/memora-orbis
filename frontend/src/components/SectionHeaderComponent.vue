<template>
  <div class="section-header">
    <slot></slot>
    <hr class="line">
  </div>
</template>

<script>
    export default {
        name: "SectionHeader"
    };
</script>

<style scoped>
    .section-header {
        color: #1e1e1e;
        font-size: 1.5rem;
        font-weight: 700;
        padding: 1.75rem;
    }

    .line {
        margin: 0.1rem;
        
    }
</style>