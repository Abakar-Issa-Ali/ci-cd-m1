# 1. On utilise Node 24 (version "alpine" = très légère)
FROM node:24-alpine

# 2. Des réglages qu'on peut changer au moment de fabriquer la boîte
#    La pipeline mettra "dev" pour la branche main et "prod" pour un tag
ARG APP_ENV=dev
ARG APP_VERSION=local
ENV APP_ENV=${APP_ENV} APP_VERSION=${APP_VERSION} NODE_ENV=production

# 3. Dans la boîte, on travaille dans le dossier /app
WORKDIR /app

# 4. On copie d'abord la liste des dépendances, puis on les installe
#    (Docker garde ce résultat en mémoire, donc les reconstructions sont plus rapides)
COPY package*.json ./
RUN npm ci --omit=dev

# 5. On copie le code de l'appli
COPY src/ ./src/

# 6. On lance l'appli avec un utilisateur normal, pas l'administrateur (plus sûr)
USER node

# 7. L'appli écoute sur le port 3000, et voici la commande pour la démarrer
EXPOSE 3000
CMD ["node", "src/server.js"]