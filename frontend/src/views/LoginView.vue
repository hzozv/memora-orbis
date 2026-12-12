<template>
    <div class="login-container">
        <div id="login-view-first">
            <AppBrand />
            <p class="slogan">🎓Master <u>ANYTHING</u> <br> with smart spaced repetition.</p>
            <button type="button" class="pill-button">
                <img src="../assets/quizzes.png" alt="" class="pill-icon" />
                <span>Practice Quizzes</span>
            </button>
            <button type="button" class="pill-button">
                <img src="../assets/flashcards.png" alt="" class="pill-icon" />
                <span>Interactive Flashcards</span>
            </button>
            <button type="button" class="pill-button">
                <img src="../assets/notes.png" alt="" class="pill-icon" />
                <span>Auto Generated Notes</span>
            </button>
            <button type="button" class="pill-button">
                <img src="../assets/exams.png" alt="" class="pill-icon" />
                <span>Exam Questions</span>
            </button>
            <div id="testimonial">
                <div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
                <p class="quote"><i>"I used to struggle deciding what to study next—the spaced repetition reminders are SO HELPFUL."</i></p>
                <p><span class="author-name">— Maya K.</span><span class="author-role">, Medical Student</span></p>
            </div>
        </div>
        <div id="login-view-second">
            <div id="google-sign-in-container">
                <h1>Welcome to Memora Orbis!</h1>
                <p id="google-sign-in-tip">Sign in to access your dashboard and sync your items:</p>
                <a href="http://localhost:3000/auth/google" id="btn-link">
                    <img src="../assets/GoogleSignIn.png" id="btn">
                </a>
            </div>
        </div>
    </div>
</template>

<script>
    import AppBrand from "../components/BrandComponent.vue"
    export default {
        name: "LoginView",
        components: {
            AppBrand
        }
    };
</script>

<style scoped>

    .login-view-first {
        min-height: 100vh;
    }

    .login-view-second {
        min-height: 100vh;
    }

    #btn:hover {
        filter: brightness(1.1);
    }


    #google-sign-in-tip {
        color: gray;
    }
    #google-sign-in-container {
        display: grid;
        width: 100%;
        max-width: 28rem;           
        padding: 2.5rem 2rem;
        background-color: #fafafa;
        border-radius: 1rem;
        border: 1px solid #e2e8f0;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
        justify-items: center;
    }

    #testimonial { 
        margin-top: auto;
        align-items: center;
        max-width: 28rem;
        padding: 1.25rem 1.5rem;
        margin-top: 3rem;
        border-radius: 1rem;

        background-color: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.14);
        backdrop-filter: blur(8px);
    }

    .stars {
        color: #fbbf24; 
        font-size: 1.5rem;
        letter-spacing: 0.1em;
        margin-bottom: 0.5rem;
    }

    .quote {
        color: #f1f5f9;
        font-size: 1.25rem;
        line-height: 1.5;
        margin: 0 0 1rem 0;
    }

    .author-name {
        color: #ffffff;
        font-size: 0.875rem;
        font-weight: 600;
    }

    .author-role {
        color: #94a3b8;
        font-size: 0.75rem;
    }

    .pill-button {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        border-radius: 9999px; 
        margin-right: 1rem;
        margin-bottom: 1rem;


        background-color: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.14);
        color: #cbd5e1;

        font-size: 0.875rem;
        font-weight: 500;
        cursor: pointer;
        transition: background-color 0.2s ease, border-color 0.2s ease;
    }

    .pill-button:hover {
        background-color: rgba(255, 255, 255, 0.12);
        border-color: rgba(255, 255, 255, 0.25);
        color: #ffffff;
    }

    .pill-icon {
        width: 1rem;
        height: 1rem;
        opacity: 0.85;
    }

    .login-container {
        display: grid;
        grid-template-columns: 1fr 1fr;
        min-height: 100vh;
    }

    #login-view-first {
        grid-column: 1;
        background-color: #334155;
        color: #f1f5f9;
        padding: 2rem;
    }

    #login-view-second {
        grid-column: 2;
        background-color: #f1f5f9;
        flex: 1;
        display: flex;              
        justify-content: center;   
        align-items: center;        
        padding: 2rem;
    }

    .slogan {
        padding-top: 5rem;
        font-weight: 700;
        font-size: 3.125rem;
    }

    u {
        color: red;
    }
    
</style>




