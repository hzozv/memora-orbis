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