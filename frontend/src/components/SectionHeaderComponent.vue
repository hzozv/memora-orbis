<!-- 
SectionHeader.vue was implemented to handle reusable section headings using Vue’s <slot></slot> so views and components 
can use it to inject titles dynamically (e.g. Dashboard, Flashcards). Consistent typography (1.5rem, bold) and a 
dividing horizontal rule (.line) is kept.

This satisfies the Analysis requirement by being a reusable UI component that can be used across views and connects 
to the Design module through consistency throughout the interface.
-->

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