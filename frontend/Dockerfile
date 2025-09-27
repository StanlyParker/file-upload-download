FROM node:20 AS builder
WORKDIR /app
COPY package*.json ./
COPY . .
RUN npm ci && npx tsc

RUN npm run build

FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package*.json ./
RUN npm ci --production
EXPOSE 5173
CMD ["npm", "run", "start"]
