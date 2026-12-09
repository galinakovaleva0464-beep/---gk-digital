import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Project site: https://galinakovaleva0464-beep.github.io/---gk-digital/
  base: '/---gk-digital/',
  server: {
    port: 5173,
    strictPort: false,
  },
});
