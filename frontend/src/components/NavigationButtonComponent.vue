<!--
NavigationButton.vue was implemented to let the user navigate between study items via two ButtonComponents. 
They emit “prev” and “next” events respectively so the parent view can use it to execute methods. 
Boundaries are disabled using “disablePrev” and "disableNext" props, and styles are applied to indicate they are disabled. 

This satisfies the Analysis requirement through enabling intuitive navigation across study items, 
and connects to the Design module through the Flashcards, Quizzes, and Exam Question wireframes, 
and secondary action button colour palette. 
-->

<template>
    <BoxComponent class="nav-button-wrapper">
        <ButtonComponent class="previous-btn" :disabled="disablePrev" @click="$emit('prev')">←</ButtonComponent>
        <ButtonComponent class="next-btn" :disabled="disableNext" @click="$emit('next')">→</ButtonComponent>
    </BoxComponent>
</template>

<script>
import ButtonComponent from "../components/ButtonComponent.vue";
import BoxComponent from "../components/BoxComponent.vue";

export default {
    name: "NavigationButton",
    components: {
        ButtonComponent,
        BoxComponent
    },
    emits: ["prev", "next"],
    props: {
        disablePrev: {
            type: Boolean,
            default: false
        },
        disableNext: {
            type: Boolean,
            default: false
        }
    }
}
</script>

<style scoped>
.nav-button-wrapper {
    display: inline-flex;
    background-color: #fef3c7;
    width: fit-content;
    padding: 0.2rem 1rem 0.2rem 1rem;
}

.previous-btn, .next-btn {
    font-size: 1.5em;
    font-weight: bold;
    color: #d97706;
    background-color: #fef3c7;
    border: 0;
}

.previous-btn:disabled, .next-btn:disabled {
    opacity: 0.4;
    cursor: not-allowed;
}
</style>