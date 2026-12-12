<template>
  <div id="background">
      <slot></slot>
  </div>
</template>

<script>
  export default {
    name: "BackgroundComponent"
  };
</script>

<style scoped>
  #background {
    display: grid;
    grid-template-columns: 16rem 1fr;
    background-color: #f1f5f9;
    min-height: 100vh;
  }

</style>