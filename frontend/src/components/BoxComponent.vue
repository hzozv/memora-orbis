<template>
    <div class="rounded-box">
        <slot></slot>
  </div>
</template>

<script>
    export default {
        name: "BoxComponent"
    };
</script>

<style scoped>
    .rounded-box {
        border-radius: 0.5rem;
        padding: 1.5rem;
        border: 1px solid #e2e8f0;
        margin-left: 1.75rem;
        margin-right: 1.75rem;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.03);
    }

    .box {
      margin-bottom: 0.75rem;
  }

  .white-box {
    background-color: #ffffff;
  }

  .icy-box {
    background-color: #eff6ff;
  }

  .inner-box {
    margin: 0;
  }

  .outer-box {
    
  }

  .outer-box .inner-box {
    margin-top: 0.75rem;
    margin-left: 0;   
    margin-right: 0; 
    margin-bottom: 0;
  }

  .inner-box .inner-header {
    margin-left: -0.75rem;
  }

</style>