<template>
    <div class="flashcards">
        <SectionHeader>Flashcards</SectionHeader>
        <FlashcardDisplay></FlashcardDisplay>
    </div>
</template>

<script>
    import SectionHeader from "../components/SectionHeaderComponent.vue";
    import FlashcardDisplay from "../components/FlashcardDisplayComponent.vue";
    export default {
        name: "FlashcardsView",
        components: {
            SectionHeader,
            FlashcardDisplay
        }
    }
</script>

<style>
</style>