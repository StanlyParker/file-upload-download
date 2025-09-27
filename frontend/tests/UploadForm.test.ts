import { vi, expect, describe, it } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import UploadForm from '../src/components/UploadForm.vue';
import { wrap } from 'module';


vi.mock('../src/composables/useFiles.ts', () => {
    return {
        useFiles: () => ({
            upload: async (_file: File) => {
                return {
                    id: '1',
                    originalName: 'a.txt',
                    mimeType: 'text/plain',
                    size: '4',
                    storedName: '1.txt',
                    uploadDate: new Date().toISOString()
                };
            }
        })
    };
});

describe('UploadForm', () => {   
    it('uploads file and emits uploaded', async () => {
        const wrapper = mount(UploadForm);
        const file = new File(['hi'], 'hi.txt', { type: 'text/plain' });

        wrapper.vm.selectedFile = file;

        // const input = wrapper.find('input[type="file"]');

        // await input.trigger('change');
        // await wrapper.find('button[type="submit"]').trigger('click');
        await wrapper.vm.onSubmit();

        await flushPromises();

        await nextTick();

        console.log(wrapper.vm.successMessage);

        const successMessages = wrapper.findAll('p');
        const successText = successMessages.map(p => p.text());

        expect(successText).toContain('Uploaded successfully');
        expect(wrapper.emitted()).toHaveProperty('uploaded');
    });
});