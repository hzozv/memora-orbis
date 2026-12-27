<!--
HintButtonComponent.vue was implemented to guide the user towards a correct answer. 
It is created using ButtonComponent and frontend/src/assets/quizzes.png 
(The png happens to work well for both the button icon and the pill component in ‘/login’). 
A high contrast background and inline-flex alignment is used.

This satisfies the Analysis requirement for providing optional on-demand support, 
and connects to the design module with the Flashcards, Quizzes, and Exam Questions wireframes, 
and secondary action button colour palette.
-->

<template>
<ButtonComponent class="flashcard-hint-btn">
    <img src="../assets/quizzes.png" alt="" class="hint-icon">
    Hint
</ButtonComponent>
</template>

<script>
import ButtonComponent from "../components/ButtonComponent.vue";

export default {
    name: "HintButton",
    components: {
        ButtonComponent
    }
}
</script>

<style scoped>
.flashcard-hint-btn {
    background-color: #fef3c7;
    color: #d97706;
    font-size: 1.5em;
    padding: 0.2rem 1rem 0.2rem 1rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    margin-left: 1.75rem;
    margin-right: 1.75rem;
}

.hint-icon {
    height: 1em;
}
</style>