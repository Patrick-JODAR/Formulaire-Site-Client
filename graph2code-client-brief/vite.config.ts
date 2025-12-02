import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Charge toutes les variables d'environnement du dossier courant (.)
  // Le 3ème argument '' permet de charger toutes les variables, pas seulement celles commençant par VITE_
  const env = loadEnv(mode, '.', '');

  return {
    plugins: [react()],
    define: {
      // Sécurité : on ajoute || '' pour que ça ne plante jamais si la clé est manquante
      'process.env.API_KEY': JSON.stringify(env.API_KEY || ''),
    },
  };
});