FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY index.js ./

ENV PORT=8081
EXPOSE 8081

CMD ["node", "index.js"]