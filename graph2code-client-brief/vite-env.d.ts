/// <reference types="vite/client" />

// Fix: Augment NodeJS.ProcessEnv to type API_KEY without redeclaring 'process' which conflicts with global types
declare namespace NodeJS {
  interface ProcessEnv {
    API_KEY: string;
  }
}
