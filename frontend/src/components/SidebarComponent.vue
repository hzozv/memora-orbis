<!--
SidebarComponent.vue was implemented to handle global navigation between the main view pages 
(DashboardView.vue, FlashcardsView.vue, QuizzesView.vue, ExamQuestionsView.vue, NotesView.vue, and SettingsView.vue), 
and the active route highlighting via Vue Router's .router-link-active state.
This satisfies the Analysis requirement for intuitive movement across views and connects to the Design module 
for the fixed left-hand navigation sidebar wireframe and colour palette.
-->

<template>
    <aside class="sidebar">
        <AppBrand class="app-brand"/>
       
        <nav class="nav-links">
            <!-- Audo adds ".router-link-active" when clicked -->
            <router-link to="/dashboard" id="dashboard-btn">Dashboard</router-link>
            <router-link to="/flashcards">Flashcards</router-link>
            <router-link to="/quizzes">Quizzes</router-link>
            <router-link to="/examquestions">Exam Questions</router-link>
            <router-link to="/notes">Notes</router-link>
            <router-link to="/settings">Settings</router-link>
        </nav>

        <div class="sidebar-footer">User Profile</div>
    </aside>

</template>

<script>
  import AppBrand from "../components/BrandComponent.vue"
  export default {
    name: "AppSidebar",
    components: {
      AppBrand
    }
  };
</script>

<style scoped>

  #dashboard-btn {
    margin-top: 6rem;
  }

  .nav-links a:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }

  .nav-links a.router-link-active {
    background-color: #2563eb;
    color: #ffffff;
    font-weight: 600;
  }

  .nav-links {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }


  .sidebar {
    position: fixed;
    width: 16rem;
    height: 100vh;
    background-color: #334155; 
    color: #f1f5f9;
    display: flex;
    flex-direction: column;
    padding: 1.25rem 0.875rem;
    box-sizing: border-box;
    margin: 0;
    top: 0; 
    left: 0;
  }


  .nav-links a {
    color: #dce3ec;
    text-decoration: none;
    padding: 0.625rem 1rem;
    border-radius: 0.5rem;
    text-align: center;
    transition: background-color 0.2s;
  }

  .sidebar-footer {
    margin-top: auto; 
    padding-top: 1rem;
    display: flex;
    align-items: center;
    gap: 0.625rem;
  }
</style>