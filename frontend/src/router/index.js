// Full Pages

import { createRouter, createWebHistory } from "vue-router";

// Importing views
import DashboardView from "../views/DashboardView.vue";
import FlashcardsView from "../views/FlashcardsView.vue";
import QuizzesView from "../views/QuizzesView.vue";
import ExamQuestionsView from "../views/ExamQuestionsView.vue";
import NotesView from "../views/NotesView.vue";
import SettingsView from "../views/SettingsView.vue";
import LoginView from "../views/LoginView.vue";
import UserProfileView from "../views/UserProfileView.vue";
import LogoutView from "../views/LogoutView.vue";

// Create route objects for sidebar
const routes = [
  {
    path: "/",
    redirect: "/login",
    component: LoginView,
  },
  {
    path: "/login",
    name: "login",
    component: LoginView,
  },
  {
    path: "/dashboard",
    name: "dashboard",
    component: DashboardView,
  },
  {
    path: "/flashcards",
    name: "flashcards",
    component: FlashcardsView,
  },
  {
    path: "/quizzes",
    name: "quizzes",
    component: QuizzesView,
  },
  {
    path: "/examquestions",
    name: "exam-questions",
    component: ExamQuestionsView,
  },
  {
    path: "/notes",
    name: "notes",
    component: NotesView,
  },
  {
    path: "/settings",
    name: "settings",
    component: SettingsView,
  },
  {
    path: "/userprofile",
    name: "userprofile",
    component: UserProfileView,
  },
  {
    path: "/logout",
    name: "logout",
    component: LogoutView,
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/",
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
