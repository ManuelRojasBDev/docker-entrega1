FROM node:24-alpine

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiamos primero el package.json para aprovechar la caché de capas
COPY package.json .
RUN npm install --production

# Copiamos el resto del código
COPY src/ ./src/

EXPOSE 3000

CMD ["node", "src/server.js"]