import express from "express";
import cors from 'cors';
import { uploadMiddleware } from "../middleware/validateUpload.js";
import {
  uploadFileHandler,
  listFilesHandler,
  downloadFileHandler,
  deleteFileHandler,
} from "../controllers/fileController.js";

const router = express.Router();

router.use(cors({
    origin: process.env.CORS_ORIGIN ?? 'http://localhost:5173',
    credentials: true
}));

router.post("/files", uploadMiddleware("file"), uploadFileHandler);

router.get("/files", listFilesHandler);

router.get("/files/:id", downloadFileHandler);

router.delete("/files/:id", deleteFileHandler);

export default router;
