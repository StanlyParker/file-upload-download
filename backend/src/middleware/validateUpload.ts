import multer from "multer";
import type { Request, RequestHandler } from "express";

const memoryStorage = multer.memoryStorage();

export const uploadMiddleware = (
  fieldName = "file",
  maxFileSize = Number(process.env.MAX_FILE_SIZE_BYTES ?? "5242880"),
): RequestHandler => {
  const upload = multer({
    storage: memoryStorage,
    limits: {
      fileSize: maxFileSize,
    },
    fileFilter: (_req: Request, file: Express.Multer.File, cb) => {
      cb(null, true);
    },
  });

  return upload.single(fieldName);
};
