<!--
TaskDisplayComponent.vue was implemented to fetch and display the user's current revision task from GET /api/tasks, 
shuffle between the user’s available tasks randomly, and manage the modal pop-up handled with a v-if.  
(POST /api/tasks contains optional topic, exam board, specification, context fields, input validation, loading state, 
and error handling). 

This satisfies the Analysis requirement for creating, viewing, and managing personalised revision tasks from the dashboard, 
and connects to the Design module through the Dashboard Current Task card, Add Task Modal wireframes, 
and the taskItems schema from the entity relationship diagram. 
-->

<template>
  <div class="current-task-wrapper">
    <!-- Main Section -->
    <BoxComponent class="box white-box outer-box">
      <div class="flex-box">
        <h2>Current Task</h2>
        <ButtonComponent id="add-task-btn" @click="openModal">
          <h3>Add Task</h3>
        </ButtonComponent>
      </div>

      <BoxComponent class="box inner-box icy-box">
        <h3 class="inner-header">
          {{
            currentTask
              ? currentTask.TaskTitle
              : "No tasks yet — add one to get started!"
          }}
        </h3>
        <ButtonComponent id="complete-btn">
          <h3>Complete</h3>
        </ButtonComponent>
        <ButtonComponent id="shuffle-btn" @click="shuffleTask">
          <h3>Shuffle</h3>
        </ButtonComponent>
      </BoxComponent>
    </BoxComponent>

    <!-- AddTask Modal Pop Up -->
    <Transition name="modal">
      <div v-if="showModal" class="modal-backdrop" @click.self="closeModal">
        <BoxComponent class="modal-card white-box">
          <div class="modal-header">
            <h3>Create New Task</h3>
            <button class="close-x" @click="closeModal">&times;</button>
          </div>

          <BoxComponent class="icy-box inner-box">
            <input
              v-model="newTaskTitle"
              type="text"
              class="modal-input"
              placeholder="Enter task title..."
              @keyup.enter="saveTask"
              required
              maxlength="200"
            />
          </BoxComponent>

          <hr />

          <div class="modal-options">
            <h3>Optional Information (Recommended)</h3>
            <BoxComponent class="icy-box inner-box">
              <input
                v-model="topic"
                type="text"
                class="modal-input"
                placeholder="Enter topic..."
                @keyup.enter="saveTask"
                maxlength="200"
              />
              <input
                v-model="examBoard"
                type="text"
                class="modal-input"
                placeholder="Enter exam board..."
                @keyup.enter="saveTask"
                maxlength="200"
              />
              <input
                v-model="specification"
                type="text"
                class="modal-input"
                placeholder="Enter specification link..."
                @keyup.enter="saveTask"
              />
              <input
                v-model="information"
                type="text"
                class="modal-input"
                placeholder="Enter any information you have about your chosen topic..."
                @keyup.enter="saveTask"
              />
            </BoxComponent>
          </div>

          <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>

          <div class="modal-actions">
            <ButtonComponent id="create-task-btn" @click="saveTask">
              {{ isSaving ? "Generating..." : "Create" }}
            </ButtonComponent>
            <ButtonComponent id="cancel-btn" @click="closeModal"
              >Cancel</ButtonComponent
            >
          </div>
        </BoxComponent>
      </div>
    </Transition>
  </div>
</template>

<script>
import BoxComponent from "./BoxComponent.vue";
import ButtonComponent from "./ButtonComponent.vue";

export default {
  name: "TaskDisplayComponent",
  components: {
    BoxComponent,
    ButtonComponent,
  },
  data() {
    return {
      showModal: false,
      isSaving: false,
      errorMessage: "",
      newTaskTitle: "",
      topic: "",
      examBoard: "",
      specification: "",
      information: "",
      tasks: [],
      currentTaskIndex: 0,
    };
  },
  computed: {
    currentTask() {
      if (!this.tasks.length) {
        return null;
      }
      return this.tasks[this.currentTaskIndex] || this.tasks[0];
    },
  },
  async mounted() {
    await this.fetchTasks();
  },
  methods: {
    openModal() {
      this.errorMessage = "";
      this.showModal = true;
    },

    closeModal() {
      this.showModal = false;
      this.errorMessage = "";
      this.newTaskTitle = "";
      this.topic = "";
      this.examBoard = "";
      this.specification = "";
      this.information = "";
    },

    shuffleTask() {
      if (this.tasks.length <= 1) {
        return;
      }
      let nextIndex;
      do {
        nextIndex = Math.floor(Math.random() * this.tasks.length);
      } while (nextIndex === this.currentTaskIndex);
      this.currentTaskIndex = nextIndex;
    },

    async fetchTasks() {
      try {
        const response = await fetch("http://localhost:3000/api/tasks", {
          credentials: "include",
        });
        if (!response.ok) throw new Error("Failed to load tasks");
        this.tasks = await response.json();
        this.currentTaskIndex = 0;
      } catch (error) {
        console.error("Error fetching tasks:", error);
      }
    },

    async saveTask() {
      if (!this.newTaskTitle.trim() || this.isSaving) {
        return;
      }

      this.isSaving = true;
      this.errorMessage = "";

      try {
        const response = await fetch("http://localhost:3000/api/tasks", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            title: this.newTaskTitle,
            topic: this.topic,
            examBoard: this.examBoard,
            specification: this.specification,
            information: this.information,
          }),
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData.error || "Failed to create task");
        }

        const savedTask = await response.json();
        console.log("Saved to backend:", savedTask);

        this.tasks.push(savedTask);
        this.currentTaskIndex = this.tasks.length - 1;

        this.closeModal();
      } catch (error) {
        console.error("Error saving task:", error);
        this.errorMessage = error.message;
      } finally {
        this.isSaving = false;
      }
    },
  },
};
</script>

<style scoped>
.inner-box {
  padding-top: 1rem;
}
.flex-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

#add-task-btn {
  color: #ffffff;
  padding-left: 1rem;
  padding-right: 1rem;
}

#complete-btn,
#shuffle-btn {
  width: 49%;
  color: #ffffff;
}

#complete-btn,
#add-task-btn,
#create-task-btn {
  margin-right: 1rem;
  background-color: #2563eb;
}

#shuffle-btn,
#cancel-btn {
  background-color: #868e96;
}

#create-task-btn,
#cancel-btn {
  color: #ffffff;
  padding-left: 1rem;
  padding-right: 1rem;
}

.error-text {
  color: #dc2626;
  margin-top: 0.75rem;
  margin-bottom: 0;
  font-size: 0.9rem;
}

/* Popup Backdrop & Card */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-card,
.modal-leave-active .modal-card {
  transition:
    transform 0.2s ease,
    opacity 0.2s ease;
}

.modal-enter-from .modal-card,
.modal-leave-to .modal-card {
  opacity: 0;
  transform: scale(0.95) translateY(-10px);
}

.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(15, 23, 42, 0.55);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-card {
  width: 90%;
  max-width: 37.5rem;
  border-radius: 0.75rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.modal-header h3 {
  margin: 0;
}

.close-x {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #64748b;
}

.modal-input {
  width: 100%;
  box-sizing: border-box;
  font: inherit;
  border: 1px solid #cbd5e1;
  background-color: #e9ecef;
  border-radius: 8px;
  outline: none;
  padding: 0.6rem 0.8rem;
}

.modal-input:focus {
  border-color: #2563eb;
}

.modal-actions {
  margin-top: 1rem;
}

.icy-box input {
  margin: 0.25rem;
}
</style>
