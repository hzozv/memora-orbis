// Full Pages

import { createRouter, createWebHistory } from "vue-router";

// Importing views
import DashboardView from "../views/DashboardView.vue";
import FlashcardsStudyView from "../views/FlashcardsStudyView.vue";
import QuizzesStudyView from "../views/QuizzesStudyView.vue";
import ExamQuestionsStudyView from "../views/ExamQuestionsStudyView.vue";
import FlashcardsManageView from "../views/FlashcardsManageView.vue";
import QuizzesManageView from "../views/QuizzesManageView.vue";
import ExamQuestionsManageView from "../views/ExamQuestionsManageView.vue";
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
    path: "/flashcards-manage",
    name: "flashcards-manage",
    component: FlashcardsManageView,
  },
  {
    path: "/flashcards/study/:taskId",
    name: "flashcards-study",
    component: FlashcardsStudyView,
    props: true,
  },
  {
    path: "/quizzes-manage",
    name: "quizzes-manage",
    component: QuizzesManageView
  },
  {
    path: "/quizzes/study/:taskId",
    name: "quizzes-study",
    component: QuizzesStudyView,
    props: true,
  },
  {
    path: "/examquestions-manage",
    name: "examquestions-manage",
    component: ExamQuestionsManageView
  },
  {
    path: "/examquestions/study/:taskId",
    name: "examquestions-study",
    component: ExamQuestionsStudyView,
    props: true,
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
