<!--
ButtonComponent.vue was implemented to handle reusable, accessible action buttons (type="button") using Vue's <slot></slot> 
to inject labels dynamically. The buttons have rounded borders, subtle shadows, and become brighter when hovered over. 

This satisfies the Analysis requirement through aiding in creating visually consistent, interactive UI controls across views, 
and connects to the Design module through the button wireframes and colour palette. 
-->

<template>
  <button type="button" class="rounded-button">
    <slot></slot>
  </button>
</template>

<script>
export default {
  name: "ButtonComponent",
};
</script>

<style scoped>
.rounded-button {
  width: fit-content;
  border-radius: 0.5rem;
  border: 1px solid #e2e8f0;
  box-shadow:
    0 1px 3px rgba(0, 0, 0, 0.05),
    0 1px 2px rgba(0, 0, 0, 0.03);
  text-align: center;
  cursor: pointer;
  transition:
    filter 0.15s ease,
    transform 0.15s ease;
}

.rounded-button:hover {
  filter: brightness(0.96);
}
</style>
