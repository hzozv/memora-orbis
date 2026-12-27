<template>
    <div class="flashcards">
        <SectionHeader>Flashcards</SectionHeader>
        <FlashcardDisplay
            :current-no="displayedFlashcards.length ? currentIndex + 1 : 0"
            :max-no="displayedFlashcards.length"
            :correct-no="correctCount"
            :incorrect-no="incorrectCount"
            :title="currentFlashcard ? currentFlashcard.question : 'No flashcards for current tasks'"
        />
        <TextBox placeholder="Type your answer..."/>
        <ButtonComponent class="show-ans-btn">Show Answer</ButtonComponent>
        <div class="flashcards-footer">
            <hr>
            <div class="flashcards-footer-actions">
                <HintButton class="flashcards-hint"/>
                <NavigationButton
                    class="flashcards-navigation"
                    :disable-prev="currentIndex <= 0"
                    :disable-next="currentIndex >= displayedFlashcards.length - 1 || displayedFlashcards.length === 0"
                    @prev="prevCard"
                    @next="nextCard"
                />
            </div>
        </div>
    </div>
</template>

<script scoped>
    import SectionHeader from "../components/SectionHeaderComponent.vue";
    import FlashcardDisplay from "../components/FlashcardDisplayComponent.vue";
    import TextBox from "../components/TextBoxComponent.vue";
    import ButtonComponent from "../components/ButtonComponent.vue";
    import HintButton from "../components/HintButtonComponent.vue";
    import NavigationButton from "../components/NavigationButtonComponent.vue";
    export default {
        name: "FlashcardsView",
        components: {
            SectionHeader,
            FlashcardDisplay,
            TextBox,
            ButtonComponent,
            HintButton,
            NavigationButton
        },
        data() {
            return {
                // Replace with real task flashcards (from API/store/props)
                flashcards: [
                    { id: 1, question: "What does HTML stand for?", answer: "HyperText Markup Language" },
                    { id: 2, question: "What does CSS stand for?", answer: "Cascading Style Sheets" },
                    { id: 3, question: "What directive creates two-way binding in Vue?", answer: "v-model" }
                ],
                // Future settings page  update this number (e.g. 5, 10, 20)
                maxFlashcards: null,
                currentIndex: 0,
                correctCount: 0,
                incorrectCount: 0
            };
        },
        computed: {
            displayedFlashcards() {
                if (this.maxFlashcards && this.maxFlashcards > 0) {
                    return this.flashcards.slice(0, this.maxFlashcards);
                }
                return this.flashcards;
            },
            currentFlashcard() {
                return this.displayedFlashcards[this.currentIndex] || null;
            }
        },
        methods: {
            prevCard() {
                if (this.currentIndex > 0) {
                    this.currentIndex--;
                }
            },
            nextCard() {
                if (this.currentIndex < this.displayedFlashcards.length - 1) {
                    this.currentIndex++;
                }
            }
        }
    }
</script>

<style>
.flashcards {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

.show-ans-btn {
    color: #ffffff;
    background-color: #2563eb;
    margin: 0 auto;
    margin-top: 0.7rem;
    font-size: 1.5em;
    padding: 0.2rem 2rem 0.2rem 2rem;
}

.flashcards-footer {
    margin-top: auto;
}

.flashcards-footer-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
}

.flashcards-hint {
    margin-left: 0;
}

.flashcards-navigation {
    margin-right: 0;
}

hr {
    margin-left: 1.7rem;
    margin-right: 1.7rem;
}


</style>