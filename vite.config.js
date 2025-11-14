// vite.config.js (Código CORREGIDO)
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react'; // <<-- Usa 'import'

export default defineConfig({
  plugins: [react()],
  
  // Mantenemos esta configuración de build por si acaso la necesitas más adelante,
  // pero la puedes borrar si solo vas a usar React.
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
      },
    },
  },
});