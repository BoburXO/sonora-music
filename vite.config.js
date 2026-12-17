import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Demo tracks are streamed from soundhelix.com (free example songs).
// In dev/preview we proxy them through Vite so the audio is same-origin —
// that lets the Web Audio API read real frequency data for the visualizers.
const audioProxy = {
  '/sh': {
    target: 'https://www.soundhelix.com',
    changeOrigin: true,
    rewrite: (p) => p.replace(/^\/sh/, '/examples/mp3'),
  },
}

export default defineConfig({
  plugins: [react()],
  server: { proxy: audioProxy },
  preview: { proxy: audioProxy },
})
