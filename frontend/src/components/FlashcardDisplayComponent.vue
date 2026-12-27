<!--
FlashcardDisplayComponent.vue was implemented to display the current flashcard prompt, card counter (currentNo out of maxNo), 
and scores (correctNo and incorrectNo). Unlike other components developed in Sprint 2 (e.g. ProgressionComponent, StreakComponent), 
information or defaults will be passed using Vue props 
(e.g. :title="currentFlashcard ? currentFlashcard.question : 'No flashcards for current tasks'" from the parent view). 
It is styled using BoxComponent and PillComponent.

This satisfies the Analysis requirement by providing clear visual feedback and progress tracking during flashcard sessions, 
and connects to the Design module through the Flashcards page wireframe and the flashcards schema (Question displayed as title) 
from the entity relationship diagram. 
-->

<template>
    <div class="current-flashcard-wrapper">
        <BoxComponent class="box white-box outer-box">
            <div class="flashcard-header">
                <h2>Flashcard {{currentNo}} out of {{maxNo}}</h2>
                <div class="score-pills">
                    <PillComponent class="correct-display">✔ {{correctNo}}</PillComponent>
                    <PillComponent class="incorrect-display">✖ {{incorrectNo}}</PillComponent>
                </div>
            </div>
            <BoxComponent class="box inner-box icy-box">
                <h3 class="inner-header">{{title}}</h3>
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
        },
        props: {
            currentNo: {
                type: Number,
                default: 0
            },
            maxNo: {
                type: Number,
                default: 0
            },
            correctNo: {
                type: Number,
                default: 0
            },
            incorrectNo: {
                type: Number,
                default: 0
            },
            title: {
                type: String,
                default: "No flashcards available"
            }
        }
    }
</script>

<style scoped>
.correct-display {
    background-color: #69db7c;
    border: 1px solid green;
    color: green;
}

.correct-display:hover {
    background-color: #8ce99a; 
    box-shadow: 0 0 12px rgba(100, 220, 120, 1);
}

.incorrect-display {
    background-color: #ff8787;
    border: 1px solid red;
    color: red;
}

.incorrect-display:hover {
    background-color: #ffa8a8; 
    box-shadow: 0 0 12px rgba(255, 135, 135, 1);
}

.flashcard-header {
    display: flex;
    justify-content: space-between; 
    align-items: center;            
    width: 100%;
}

.score-pills {
    display: flex;
    align-items: center;
    gap: 0.75rem; 
}
</style>