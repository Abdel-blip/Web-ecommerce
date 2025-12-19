import { defineConfig } from 'vite';
import angular from '@analogjs/vite-plugin-angular'; 

export default defineConfig({
  plugins: [angular()],
  server: {
    
    headers: {
      'Content-Security-Policy': "default-src 'self'; style-src 'self' 'unsafe-inline'"
    }
  }
});