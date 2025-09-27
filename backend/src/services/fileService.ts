import path from "path";
import { promises as fs } from "fs";
import { v4 as uuidv4 } from "uuid";
import type { StoredFileMeta } from "../types/fileTypes.js";
import { ensureDir, readJsonFile, writeJsonFile } from "../utils/fsUtils.js";

const DEFAULT_UPLOAD_DIR = process.env.UPLOAD_DIR ?? "uploads";
const DEFAULT_INDEX = process.env.STORAGE_INDEX ?? "storage/index.json";

export class FileService {
  private uploadDir: string;
  private indexPath: string;

  constructor(uploadDir = DEFAULT_UPLOAD_DIR, indexPath = DEFAULT_INDEX) {
    this.uploadDir = uploadDir;
    this.indexPath = indexPath;
  }

  public async init(): Promise<void> {
    await ensureDir(this.uploadDir);
    await ensureDir(path.dirname(this.indexPath));
    const existing = await readJsonFile<StoredFileMeta[]>(this.indexPath, []);
    await writeJsonFile(this.indexPath, existing);
  }

  public async saveFile(
    buffer: Buffer,
    originalName: string,
    mimeType: string,
  ): Promise<StoredFileMeta> {
    const id = uuidv4();
    const ext = path.extname(originalName) ?? "";
    const storedName = `${id}${ext}`;
    const dest = path.join(this.uploadDir, storedName);

    try {
      await fs.writeFile(dest, buffer, { encoding: "utf-8" });
    } catch (err) {
      if (
        err instanceof Error ||
        (typeof err === "object" && err !== null && "code" in err)
      ) {
        await fs.writeFile(dest, buffer);
      } else {
        throw err;
      }
    }

    const meta: StoredFileMeta = {
      id,
      originalName,
      mimeType,
      size: buffer.byteLength,
      storedName,
      uploadDate: new Date().toISOString(),
    };

    const index = await readJsonFile<StoredFileMeta[]>(this.indexPath, []);
    index.push(meta);
    await writeJsonFile(this.indexPath, index);
    return meta;
  }

  public async listFiles(): Promise<StoredFileMeta[]> {
    return readJsonFile<StoredFileMeta[]>(this.indexPath, []);
  }

  public async getFileMeta(id: string): Promise<StoredFileMeta | null> {
    const index = await readJsonFile<StoredFileMeta[]>(this.indexPath, []);
    return index.find((i) => i.id === id) ?? null;
  }

  public async createReadStreamPath(id: string): Promise<string> {
    const meta = await this.getFileMeta(id);
    if (!meta) {
      throw new Error("File not found");
    }
    const filePath = path.join(this.uploadDir, meta.storedName);
    await fs.access(filePath);
    return filePath;
  }

  public async deleteFile(id: string): Promise<void> {
    const index = await readJsonFile<StoredFileMeta[]>(this.indexPath, []);
    const itemIndex = index.findIndex((i) => i.id === id);
    if (itemIndex === -1) {
      throw new Error("File not found");
    }
    const [meta] = index.splice(itemIndex, 1);
    await writeJsonFile(this.indexPath, index);
    const filePath = path.join(this.uploadDir, meta.storedName);
    await fs.unlink(filePath).catch((err) => {
      if ((err as NodeJS.ErrnoException).code !== "ENOENT") {
        throw err;
      }
    });
  }
}
