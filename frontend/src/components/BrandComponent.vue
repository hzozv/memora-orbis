<template>
    <div class="brand_header">
        <img src="../assets/logo.png" class="logo">
        <span class="brand_name">Memora Orbis</span>
    </div>
</template>

<script>
    export default {
        name: "AppBrand"
    };
</script>

<style scoped>
    .logo {
        height: 3rem; 
        margin-right: 1rem;
    }

    .brand_name {
        font-size: 1.5rem;
        font-weight: 700;
    }

    .brand_header {
        display: flex;
        align-items: center;
        margin-bottom: 6rem;
        position: absolute;
        color: #f1f5f9;
    }
</style>