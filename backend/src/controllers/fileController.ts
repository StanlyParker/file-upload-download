import type { Request, Response } from "express";
import fs from "fs";
import path from "path";
import type { StoredFileMeta } from "../types/fileTypes.js";
import { FileService } from "../services/fileService.js";

const fileService = new FileService();

export async function initServices(): Promise<void> {
  await fileService.init();
}

export async function uploadFileHandler(
  req: Request,
  res: Response,
): Promise<void> {
  if (!req.file) {
    res.status(400).json({ error: "No file uploaded" });
    return;
  }
  const buffer = req.file.buffer;
  const originalName = req.file.originalname;
  const mimeType = req.file.mimetype;

  const meta: StoredFileMeta = await fileService.saveFile(
    buffer,
    originalName,
    mimeType,
  );
  res.status(201).json({ file: meta });
}

export async function listFilesHandler(
  _req: Request,
  res: Response,
): Promise<void> {
  const list = await fileService.listFiles();
  res.json({ files: list });
  return;
}

export async function downloadFileHandler(
  req: Request,
  res: Response,
): Promise<void> {
  const { id } = req.params;
  const meta = await fileService.getFileMeta(id);
  if (!meta) {
    res.status(404).json({ error: "File not found" });
    return;
  }

  const filePath = path.resolve(
    process.cwd(),
    process.env.UPLOAD_DIR ?? "uploads",
    meta.storedName,
  );

  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${meta.originalName}"`,
  );
  res.setHeader("Content-Type", meta.mimeType);
  const readStream = fs.createReadStream(filePath);
  readStream.on("error", () => {
    res.status(404).json({ error: "File not found " });
  });
  readStream.pipe(res);
}

export async function deleteFileHandler(
  req: Request,
  res: Response,
): Promise<void> {
  const { id } = req.params;
  await fileService.deleteFile(id);
  res.status(204).send();
  return;
}
