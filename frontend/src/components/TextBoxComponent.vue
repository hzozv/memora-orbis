<!--
TextBoxComponent.vue was implemented to handle reusable multi-line user text input using a <textarea>. 
It is bound to the data property “answer” using v-model="answer", 
a customisable placeholder prop is used and defaulted to “Input Text” that can be changed by the parent view, 
and visual feedback using :focus-within is provided to alert the user they have selected the text box. 

This satisfies the Analysis requirement by allowing users to type answers during study sessions, 
and connects to the Design module with the Flashcards wireframe and consistent card styling.
-->

<template> 
    <BoxComponent class="flashcard-answer-box">
            <textarea
            v-model="answer"
            type="text"
            :placeholder=placeholder
            rows="2"
            class="flashcard-answer-box-input"
            />
    </BoxComponent>
</template>

<script>
import BoxComponent from "../components/BoxComponent.vue";
export default {
    name: "TextBox",
    data() {
        return {
            answer: ""
        }
    },
    components: {
        BoxComponent
    },
    props: {
        placeholder: {
            type: String,
            default: "Input Text"
        }
    }
}
</script>

<style>
.flashcard-answer-box {
    background-color: #e5e7eb;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
}


.flashcard-answer-box:focus-within {
    border-color: black;
    box-shadow: 0 0 0 3px rgba(31, 41, 55, 0.15);
}

.flashcard-answer-box-input {
    width: 100%;
    border: none;
    outline: none;
    background: transparent;
    font-family: inherit;
    font-size: 1.25rem;
    text-align: center;
    line-height: 1.4;

}

.flashcard-answer-box-input::placeholder {
    color: #374151;
}
</style>