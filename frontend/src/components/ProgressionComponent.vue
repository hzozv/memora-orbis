<!--
ProgressionComponent.vue was implemented to fetch the authenticated user's gamification stats from GET /api/progression 
(credentials: "include"), display the current level, current xp, total XP, and remaining XP needed for the next level. 
The values are bound dynamically to an HTML <progress> bar inside a nested BoxComponent. 

This satisfies the Analysis requirement for gamified study tracking, and connects to the Design module for the Dashboard Progression
card wireframe and the users table schema from the entity relationship diagram.
-->

<template>
<BoxComponent class="white-box outer-box">
    <h3>Progression</h3>

    <BoxComponent class="inner-box icy-box">
        <label id="progression-label" for="progression-bar">
            Level <span id="current-lvl"> {{ currentLvl }} </span> 
            (XP: <span id="current-xp"> {{ currentXp }} </span>/
            <span id="current-max-xp"> {{ currentMaxXp }} </span>), 
            Total (XP: <span id="total-xp"> {{totalXp}} </span>)
        </label>
        <progress id="progression-bar" :value="currentXp" :max="currentMaxXp"></progress>

        <p>{{ currentMaxXp - currentXp}} more XP to reach {{currentLvl + 1}}!</p>
    </BoxComponent>
</BoxComponent>
</template>

<script>
import BoxComponent from "./BoxComponent.vue";
export default {
    name: "ProgressionComponent",
    components: {
            BoxComponent
        },
    data() {
        return {
            currentLvl: 1,
            currentXp: 0,
            currentMaxXp: 20,
            totalXp: 0,
            overflowedXp: 0
        }
    },
    async mounted() {
        await this.fetchProgression();
    },
    methods: {
        async fetchProgression() {
            try {
                const response = await fetch("http://localhost:3000/api/progression", {credentials: "include"});
            
                if (!response.ok) {
                    throw new Error("Failed to load progression stats");
                }

                const data = await response.json();
                this.currentLvl = data.currentLvl;
                this.currentXp = data.currentXp;
                this.currentMaxXp = data.currentMaxXp;
                this.totalXp = data.totalXp;
                this.overflowedXp = data.overflowedXp;
            } catch (error) {
                console.error("Error fetching progression: ", error);
            }

            
        }
    }
}
</script>

<style scoped>
progress {
    width: 100%;
}
</style>