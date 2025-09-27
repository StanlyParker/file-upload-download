import express from "express";
import dotenv from "dotenv";
import path from "path";
import cors from 'cors';
import fileRoutes from "./routes/fileRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { initServices } from "./controllers/fileController.js";

dotenv.config();

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.get('/test-cors', (_req, res) => {
    res.json({ message: 'CORS is working!' });
});

app.use('/api', fileRoutes);

const uploadDir = process.env.UPLOAD_DIR ?? 'uploads';

app.use('/uploads', cors({
    origin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
    credentials: true
}), express.static(path.resolve(process.cwd(), uploadDir)));



await initServices();

app.use(errorHandler);

export default app;
