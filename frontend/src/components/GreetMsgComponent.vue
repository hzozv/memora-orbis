<!--
GreetMsgComponent.vue was implemented to handle fetching the currently authenticated user's profile from GET /api/me 
with session credentials (credentials: "include"), dynamically displaying a personalised welcome message inside BoxComponent, 
and redirecting unauthenticated visitors back to /login. 

This satisfies the Analysis requirement for personalised user sessions and route protection on the dashboard, 
and connects to the Design module through the wireframe and the user’s displayName retrieved when authenticating with Passport. 
-->

<template>
  <BoxComponent class="box white-box">
    <h2 class="greet-msg" v-if="user">Welcome Back, {{ user.displayName }}!</h2>
  </BoxComponent>
</template>

<script>
  import BoxComponent from "./BoxComponent.vue";

  export default {
    name: "GreetMsgComponent",
    components: {
      BoxComponent
    },
    data() {
      return {
        user: null
      };
    },
    async mounted() {
      try {
        const response = await fetch("http://localhost:3000/api/me", {
          credentials: "include"
        });
        const data = await response.json();

        if (data.authenticated) {
          this.user = data.user;
        } else {
          this.$router.push("/login");
        }
      } catch (error) {
        console.error("Failed to fetch user:", error);
      }
    }
  };
</script>