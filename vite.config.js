// vite.config.js
// Tells Vite's bundler (Rollup) that each of these HTML files is a page of its own.
import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                index: resolve(__dirname, "index.html"),
                login: resolve(__dirname, "login.html"),
                stats: resolve(__dirname, "stats.html"),
                games: resolve(__dirname, "games.html"),
            
                // quiz pages
                quizComplete: resolve(__dirname, "quiz_complete.html"),
                quizText: resolve(__dirname, "quizzes/quiz-text.html"),
                quizImage: resolve(__dirname, "quizzes/quiz-image.html"),
                quizVoice: resolve(__dirname, "quizzes/quiz-voice.html"),

                // game pages (unimplemented but still exist)
                gameImage: resolve(__dirname, "games/game-image.html"),
                gameText: resolve(__dirname, "games/game-text.html"),
                gameVoice: resolve(__dirname, "games/game-voice.html"),
            }
        }
    }
});