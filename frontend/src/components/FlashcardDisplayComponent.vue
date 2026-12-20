<template>
    <div class="current-flashcard-wrapper">
        <BoxComponent class="box white-box outer-box">
            <h2>Flashcard {current_no} out of {max_no}</h2>
            <PillComponent>e</PillComponent>
            <PillComponent>e</PillComponent>
            <BoxComponent class="box inner-box icy-box">
                <h3 class="inner-header">{Flashcard_title}</h3>
            </BoxComponent>
        </BoxComponent>
    </div>
</template>

<script>
    import BoxComponent from "./BoxComponent.vue";
    import PillComponent from "./PillComponent.vue";

    export default {
        name: "FlashcardDisplay",
        components: {
            BoxComponent,
            PillComponent
        }
    }
</script>

<style>
</style>