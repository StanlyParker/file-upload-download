FROM node:20 AS base
WORKDIR /app
COPY package*.json ./
COPY . .
RUN npm ci --production=false && npx tsc

RUN npm run build

FROM node:20-alpine AS production
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY --from=base /app/dist ./dist

RUN mkdir -p /app/uploads /app/storage
ENV NODE_ENV=production
EXPOSE 4000
CMD ["node", "dist/server.js"]