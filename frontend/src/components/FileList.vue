<template>
    <div>
        <div class="flex items-center justify-between mb-3">
            <h2 class="text-lg font-medium">Files</h2>
            <button v-on:click="reload" class="rounded border px-3 py-1">Refresh</button>
        </div>

        <div v-if="loading" class="text-slate-600">Loading...</div>
        <div v-if="error" class="text-red-600">{{ error }}</div>

        <ul class="space-y-3">
            <li v-for="file in files" v-bind:key="file.id" class="p-3 bg-white border rounded flex items-center justify-between">
                <div>
                    <div class="font-medium">{{  file.originalName }}</div>
                    <div class="text-sm test-slate-500">{{  file.size }} bytes • {{ new Date(file.uploadDate).toLocaleString() }}</div>
                </div>
                <div class="flex gap-2">
                    <button v-on:click="downloadFile(file)" class="rounded border px-3 py-1">Download</button>
                    <button v-on:click="deleteFile(file)" class="rounded border px-3 py-1 text-red-600">Delete</button>
                </div>
            </li>
        </ul>

        <div v-if="files.length === 0 && !loading" class="text-slate-600 mt-3">No files uploaded yet.</div>
    </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, watch, PropType } from 'vue';
import { useFiles } from '../composables/useFiles';
import type { StoredFileMeta } from '../types/fileTypes';

export default defineComponent({
    name: 'FileList',
    props: {
        refreshKey: {
            type: Number as PropType<number>,
                required: false
        }
    },
    setup(props) {
        const { files, loading, error, listFiles, download, remove } = useFiles();

        async function reload(): Promise<void> {
            await listFiles();
            return;
        }

        async function downloadFile(file: StoredFileMeta): Promise<void> {
            const blob = await download(file.id);
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = file.originalName;
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
        }

        async function deleteFile(file: StoredFileMeta): Promise<void> {
            await remove(file.id);
            await listFiles();
        }

        onMounted(() => {
            console.log('Vue mounted');
            void listFiles();
        });

        watch(
            () => props.refreshKey,
            async (): Promise<void> => {
                await listFiles();
            }
        );

        return { files, loading, error, downloadFile, deleteFile, reload };
    }
});
</script>