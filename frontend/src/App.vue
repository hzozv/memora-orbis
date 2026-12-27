<!-- 
App.vue was implemented to handle and render the persistent navigation of SidebarComponent.vue based on the active route 
(e.g. $route.path !== ‘/login’) and text styling. 
This satisfies the Analysis requirement for clean navigation and connects to the Design module for the overall page layout grid 
and visual consistency across all routes (except ‘/login’).
-->
<template>
  <div class="app-layout">
    <AppSideBar v-if="$route.path !== '/login'" />
    
    <BackgroundComponent v-if="$route.path !== '/login'">
      <main class="main-content">
        <router-view />
      </main>
    </BackgroundComponent>

    <!-- Renders full-screen on /login without the sidebar or background grid -->
    <main v-else>
      <router-view />
    </main>
  </div>
</template>

<script>
  import AppSideBar from "./components/SidebarComponent.vue";
  import BackgroundComponent from "./components/BackgroundComponent.vue";

  export default {
    name: "App",
    components: {
      AppSideBar,
      BackgroundComponent
    }
  };
</script>

<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');

  html, body {
    margin: 0;
    padding: 0;
  }

  #app {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, Helvetica, Arial, sans-serif;
    letter-spacing: -0.02em;
    margin: 0;
    padding: 0;
  }

  .main-content {
    grid-column: 2;
  }

  /*
  * {
  outline: 1px solid red !important;
}*/
  
</style>