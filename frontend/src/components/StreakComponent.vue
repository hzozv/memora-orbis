<!--
StreakComponent.vue was implemented to fetch the user's current streak from GET /api/streak, 
trigger a daily check-in via POST /api/streak/checkin (credentials: "include"), and creating a 7-day visual tracker 
(weekDays) that dynamically connects consecutive completed days using pill-shaped styling (.start, .middle, .end, .single) 
and with error handling. 

This satisfies the Analysis requirement for motivating consistent daily revision through gamification, 
and connects to the Design module for the Dashboard Daily Streak card wireframe and the currentStreak attribute in the users 
table schema from the entity relationship diagram. 
-->

<template>
    <BoxComponent id="daily-streak" class="white-box outer-box">
        <h3>Daily Streak</h3>
    <BoxComponent class="inner-box icy-box">
        <!-- Day Labels -->
        <div class="days-row">
            <span 
                v-for="day in weekDays" 
                :key="day.label" 
                class="day-label"
                :class="{ today: day.isToday}"
            >
                {{ day.label }}
            </span>
        </div>

        <!-- Circles, Tick, Star -->
        <div class="circles-row">
            <div
                v-for="day in weekDays"
                :key="day.label"
                class="circle"
                :class="[day.isCompleted ? 'completed' : '', day.pillShape]"
            >
                <span v-if="day.isCompleted" class="checkmark">✓</span>
                <span v-else-if="day.index === 6" class="star">☆</span>
                <div v-else class="gray-circle"></div>
            </div>
        </div>
    </BoxComponent>
    </BoxComponent>
</template>

<script>
    import BoxComponent from "./BoxComponent.vue";
    export default {
        name: "StreakComponent",
        components: {
            BoxComponent
        },
        data() {
            return {
                dayLabels: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
                streak: 0,
                todayIndex: new Date().getDay()
            }
        },
        async mounted() {
            try {
                const response = await fetch("http://localhost:3000/api/streak", {
                    method: "GET",
                    credentials: "include"
                });
                const data = await response.json();
                if (response.ok) {
                    this.streak = data.currentStreak;
                }
                await this.checkInStreak()
            } 
            catch (error) {
                console.error("Failed to load streak:", error);
            }
        },
        methods: {
            async checkInStreak() {
                try {
                    const response = await fetch("http://localhost:3000/api/streak/checkin", {
                        method: "POST",
                        credentials: "include"
                    });
                    const data = await response.json();
                    if (response.ok) {
                        this.streak = data.currentStreak;
                    }
                }

                catch (error) {
                    console.error("Failed to check in streak:", error);
                }
            }
        },
        computed: {
            weekDays() {
                /* Stop Streak value from going into negatives */
                const start = Math.max(0, this.todayIndex - this.streak + 1);
                const end = this.todayIndex;

                /* Determines how completed day should look like */
                return this.dayLabels.map((label, index) => {
                    const isCompleted = this.streak > 0 && index >= start && index <= end;
                    const prevCompleted = this.streak > 0 && index - 1 >= start && index - 1 <= end;
                    const nextCompleted = this.streak > 0 && index + 1 >= start && index + 1 <= end;

                    let pillShape = "";
                    if (isCompleted) {
                        if (prevCompleted && nextCompleted) {
                            pillShape = "middle";
                        }
                        else if (nextCompleted) {
                            pillShape = "start";
                        }
                        else if (prevCompleted) {
                            pillShape = "end";
                        }
                        else {
                            pillShape = "single";
                        }
                    }

                    return {
                        label,
                        index,
                        isToday: index === this.todayIndex,
                        isCompleted,
                        pillShape
                    }
                });
            }
        }
    };
</script>

<style scoped>
    .day-label.today {
        color: #f59e0b;
        font-weight: 700;
    }

    .gray-circle {
        width: 2rem;
        background-color: #dbe6f5; 
        border-radius: 50%;
        height: 2rem;
        position: flex;
    }

    .days-row, .circles-row {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        align-items: center;
        text-align: center;
    }

    .days-row {
        margin-bottom: 0.5rem;
    }

    .day-label {
        color: #64748b;
        margin: 0;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 0.85rem;
        font-weight: 600;
        padding: 0;
    }

    .circle {
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .star {
        color: #f59e0b;
        width: 2rem;
        height: 2rem;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 3.2rem;
        line-height: 1;
    }

    .circle {
        height: 2rem; /* Matches circles so pill bar has the exact same height */
        display: flex;
        justify-content: center;
        align-items: center;
    }

    /* Orange-gold background for completed days */
    .circle.completed {
        background: linear-gradient(90deg, #f59e0b 0%, #fbbf24 100%);
    }

    /* Round only the outer ends of the connected pill */
    .circle.start {
        border-radius: 999px 0 0 999px;
    }

    .circle.middle {
        border-radius: 0;
    }

    .circle.end {
        border-radius: 0 999px 999px 0;
    }

    .circle.single {
        border-radius: 999px;
    }

    .checkmark {
        color: #ffffff;
        font-size: 1.1rem;
        font-weight: 800;
        line-height: 1;
    }
</style>