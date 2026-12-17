import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    // Relative base so the build works on GitHub Pages, Netlify and Vercel.
    base: './Stock-decisions/',
    server: { port: 5173, open: true },
});
