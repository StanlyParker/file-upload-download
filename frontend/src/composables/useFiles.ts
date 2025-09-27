import axios from 'axios';
import type { Ref } from 'vue';
import { ref } from 'vue';
import type { StoredFileMeta } from '../types/fileTypes';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:4000';

export function useFiles() {
    const files: Ref<StoredFileMeta[]> = ref([]);
    const loading = ref(false);
    const error = ref<string | null>(null);

    async function listFiles(): Promise<void> {
        loading.value = true;
        error.value = null;
        try {
            const res = await axios.get<{ files: StoredFileMeta[] }>(`${API_BASE}/api/files`);
            files.value = res.data.files;
        } catch (err) {
            error.value = (err as Error).message;
            files.value = [];
        } finally {
            loading.value = false;
        }
    }

    async function upload(file: File): Promise<StoredFileMeta> {
        const fd = new FormData();
        fd.append('file', file);
        const res = await axios.post<{ file: StoredFileMeta }>(`$API_BASE/api/files`, fd, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return res.data.file;
    }

    async function download(id: string): Promise<Blob> {
        const res = await axios.get<Blob>(`${API_BASE}/api/files/${encodeURIComponent(id)}`, {
            responseType: 'blob'
        });
        return res.data;
    }

    async function remove(id: string): Promise<void> {
        await axios.delete<void>(`${API_BASE}/api/files/${encodeURIComponent(id)}`);
        return;
    }

    return { files, loading, error, listFiles, upload, download, remove };
}

