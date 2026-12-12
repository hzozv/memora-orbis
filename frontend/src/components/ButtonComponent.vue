<template>
  <button type="button" class="rounded-button">
    <slot></slot>
  </button>
</template>

<script>
export default {
  name: "ButtonComponent"
};
</script>

<style scoped>
.rounded-button {
  width: fit-content;
  border-radius: 0.5rem;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.03);
  text-align: center;
  cursor: pointer;
  transition: filter 0.15s ease, transform 0.15s ease;
}

.rounded-button:hover {
  filter: brightness(0.96);
}

</style>