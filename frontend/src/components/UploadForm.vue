<template>
    <form v-on:submit.prevent="onSubmit" class="mb-4">
        <label class="blok mb-2 text-sm font-medium text-slate-700">Choose file</label>
        <input ref="inputRef" type="file" v-on:change="onFileChange" class="mb-3" />
        <div class="flex gap-2">
            <button
                :disabled="!selectedFile || uploading"
                type="submit"
                class="rounded bg-sky-600 text-white px-4 py-2 disabled:opacity-50"
            >
                {{ uploading ? 'Uploading...' : 'Upload' }}
            </button>
            <button type="button" v-on:click="clear" class="rounded border px-4 py-2">Clear</button>
        </div>

        <p v-if="error" class="text-red-600 mt2">{{ error }}</p>
        <p v-if="successMessage" class="text-green-600 mt-2">{{ successMessage }}</p>
    </form>
</template>

<script lang='ts'>
import { defineComponent, ref } from 'vue';
import { useFiles } from '../composables/useFiles';

export default defineComponent({
    name: 'UploadForm',
    emits: ['uploaded'],
    setup(_, { emit: emitEvent }) {
        const { upload } = useFiles();
        const selectedFile = ref<File | null>(null);
        const uploading = ref<boolean>(false);
        const error = ref<string | null>(null);
        const successMessage = ref<string | null>(null);
        const inputRef = ref<HTMLElement | null>(null);

        function onFileChange(e: Event): void {
            const target = e.target as HTMLInputElement;
            const files = target.files;
            if (files && files.length > 0) {
                selectedFile.value = files[0];
            } else {
                selectedFile.value = null;
            }
        }

        function clear(): void {
            selectedFile.value = null;
            if (inputRef.value instanceof HTMLInputElement) {
                inputRef.value.value = '';
            }  
        }


        async function onSubmit(): Promise<void> {
            uploading.value = true;
            error.value = null;
            successMessage.value = null;
            try {
                if (!selectedFile.value) {
                    error.value = "No file selected";
                    uploading.value = false;
                    return;
                }
                await upload(selectedFile.value);
                successMessage.value = 'Uploaded successfully';
                emitEvent('uploaded');
                setTimeout(() => clear(), 20000);
            } catch (err) {
                error.value = (err as Error).message;
            } finally {
                uploading.value = false;
            }
        }
        return { selectedFile, uploading, error, successMessage, onFileChange, onSubmit, clear, inputRef };
    }

});
</script>