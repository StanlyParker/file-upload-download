<template>
    <div class="min-h-screen bg-slate-50 p-6">
        <div class="max-w-3xl mx-auto">
            <header class="flex items-center gap-4 mb-6">
                <img alt="logo" src="/src/assets/logo.svg" class="w-12 h-12" />
                <h1 class="text-2xl font-semibold">File Upload </h1>
            </header>

            <UploadForm v-on:uploaded="onUploaded" />

            <hr class="my-6" />

            <FileList :refreshKey="refreshKey" />
        </div>
    </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import UploadForm from './components/UploadForm.vue';
import FileList from './components/FileList.vue';

export default defineComponent({
    name: 'App',
    components: { UploadForm, FileList },
    setup() {
        const refreshKey = ref<number>(0);
        function onUploaded(): void {
            refreshKey.value = Date.now();
        }
        return { refreshKey, onUploaded };
    }
});
</script>