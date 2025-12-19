const express = require('express');
const { createServer } = require('vite');

async function start() {
  const app = express();

  // Middleware CSP en premier
  app.use((req, res, next) => {
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'self'; style-src 'self' 'unsafe-inline'"
    );
    next();
  });

  // Créer le serveur Vite en mode middleware
  const vite = await createServer({
    server: { middlewareMode: true }
  });

  // Utiliser les middlewares de Vite
  app.use(vite.middlewares);

  // Démarrer le serveur
  app.listen(3000, () => {
    console.log('✅ Serveur lancé sur http://localhost:3000');
  });
}

start();