<!-- Vue Transition Component: https://vuejs.org/guide/built-ins/transition.html -->
<!-- Using the Fetch API: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch -->
<!-- Post Request Method: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/POST-->

<!-- HTTP Request Methods: https://youtu.be/tkfVQK6UxDI?si=gbS1mn2DjZJT3rSU-->
<!-- Fetch POST in JavaScript: https://youtu.be/Oive66jrwBs?si=RgQrEto4V7Z-lLtz-->
<template>
  <div class="dashboard">
      <SectionHeader>Dashboard</SectionHeader>
      <GreetMsgComponent/>
      <TaskDisplayComponent/>
  </div>
  <div class="dashboard-bottom">
        <ProgressionComponent id="progression"></ProgressionComponent>
        <StreakComponent id="daily-streak"></StreakComponent>
      </div>
</template>

<script>
  import SectionHeader from "../components/SectionHeaderComponent.vue";
  import GreetMsgComponent from "../components/GreetMsgComponent.vue";
  import TaskDisplayComponent from "../components/TaskDisplayComponent.vue";
  import ProgressionComponent from "../components/ProgressionComponent.vue";
  import StreakComponent from "../components/StreakComponent.vue";

  export default {
    name: "DashboardView",
    components: {
      SectionHeader,
      GreetMsgComponent,
      TaskDisplayComponent,
      ProgressionComponent,
      StreakComponent
    }
  };
</script>

<style scoped>

  .dashboard-bottom {
    display: flex;
  }

  #progression, #daily-streak {
    width: 49%;
    margin-left: 1.75rem;
    margin-right: 1rem;
  }

  #daily-streak {
    margin: 0;
    margin-right: 1.75rem;
  }
</style>
