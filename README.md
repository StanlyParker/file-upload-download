# File Upload / Download - FUll-stck (Vue + Express)

This repo contains a minimal but production-minded File Upload/Download app:
- **Frontend**: Vue 3 + Vite + TypeScript + Tailwind + Vitest
- **Backend**: Express + TypeScript + Multer fro uploads, simple JSON index storage
- Both services are Dockerized and orchestrated by `docker-compose`. 

## Quickstart 
```bash
npm i
npm run dev
npm run build
npm tun start

### Using Docker
```bash
docker-compose up --build