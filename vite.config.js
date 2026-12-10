import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Le front tourne sur 5173 ; l'API json-server occupe le port 3000.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
});
