import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// On this computer, VoicePal comes from its own dev server (run `npm run dev` in chinese-voicepal).
// Online, vercel.json does the same job.
const proxy = {
  '/prototypes/voicepal': {
    target: 'http://localhost:5173',
    // Vite only answers at the address with a slash on the end; Vercel accepts both.
    rewrite: (path) => path.replace(/^\/prototypes\/voicepal(?=$|\?)/, '$&/'),
  },
}

export default defineConfig({
  plugins: [react()],
  server: { proxy },
  preview: { proxy },
})
