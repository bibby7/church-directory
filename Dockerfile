FROM node:20-alpine
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
COPY prisma ./prisma
COPY server.js ./
EXPOSE 3000
CMD ["npm","start"]
