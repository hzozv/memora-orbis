<template>
  <div class="flashcards">
    <SectionHeader>Flashcards</SectionHeader>
    <FlashcardDisplay
      :current-no="displayedFlashcards.length ? currentIndex + 1 : 0"
      :max-no="displayedFlashcards.length"
      :correct-no="correctCount"
      :incorrect-no="incorrectCount"
      :title="
        currentFlashcard
          ? currentFlashcard.Question
          : 'No flashcards for current tasks'
      "
    />
    <TextBox placeholder="Type your answer..." />
    <ButtonComponent class="show-ans-btn">Show Answer</ButtonComponent>
    <div class="flashcards-footer">
      <hr />
      <div class="flashcards-footer-actions">
        <HintButton class="flashcards-hint" />
        <NavigationButton
          class="flashcards-navigation"
          :disable-prev="currentIndex <= 0"
          :disable-next="
            currentIndex >= displayedFlashcards.length - 1 ||
            displayedFlashcards.length === 0
          "
          @prev="prevCard"
          @next="nextCard"
        />
      </div>
    </div>
  </div>
</template>

<script>
import SectionHeader from "../components/SectionHeaderComponent.vue";
import FlashcardDisplay from "../components/FlashcardDisplayComponent.vue";
import TextBox from "../components/TextBoxComponent.vue";
import ButtonComponent from "../components/ButtonComponent.vue";
import HintButton from "../components/HintButtonComponent.vue";
import NavigationButton from "../components/NavigationButtonComponent.vue";
export default {
  name: "FlashcardsView",
  props: {
    taskId: {
      type: [Number, String],
      default: null,
    },
  },
  components: {
    SectionHeader,
    FlashcardDisplay,
    TextBox,
    ButtonComponent,
    HintButton,
    NavigationButton,
  },
  data() {
    return {
      flashcards: [],
      // Future settings page  update this number (e.g. 5, 10, 20)
      maxFlashcards: null,
      currentIndex: 0,
      correctCount: 0,
      incorrectCount: 0,
    };
  },
  computed: {
    activeTaskId() {
      const id = this.taskId ?? this.$route?.query?.taskId;
      return id !== null && id !== undefined && id !== "" ? Number(id) : null;
    },
    displayedFlashcards() {
      let cards = this.flashcards;

      // Filter to only the current task's flashcards
      if (this.activeTaskId !== null) {
        cards = cards.filter((card) => card.TaskID === this.activeTaskId);
      }

      if (this.maxFlashcards && this.maxFlashcards > 0) {
        return cards.slice(0, this.maxFlashcards);
      }
      return cards;
    },
    currentFlashcard() {
      return this.displayedFlashcards[this.currentIndex] || null;
    },
  },
  async mounted() {
    await this.fetchFlashcards();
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
    },
    async fetchFlashcards() {
      try {
        const response = await fetch("http://localhost:3000/api/flashcards", {
          credentials: "include",
        });
        if (!response.ok) {
          throw new Error("Failed to load flashcards");
        }
        this.flashcards = await response.json();
        this.currentIndex = 0;
      } catch (error) {
        console.error("Error fetching flashcards:", error);
      }
    },
  },
};
</script>

<style scoped>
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
