import { mount } from '@vue/test-utils';
import FileList from '../src/components/FileList.vue';
import { vi, describe, it, expect } from 'vitest';

vi.mock('../src/composables/useFiles.ts', () => {
    return {
        useFiles: () => {
            const files = [
                {
                    id: '1',
                    originalName: 'a.txt',
                    mimeType: 'text/plain',
                    size: '4',
                    storedName: '1.txt',
                    uploadDate: new Date().toISOString()
                }
            ];
            return {
                files,
                loading: false,
                error: null,
                listFiles: async () => {},
                download: async (_id: string) => new Blob(['hi'], { type: 'text/plain' }),
                remove: async (_id: string) => {}
            };
        }
    };
});

describe('FileList', () => {
    it('renders', () => {
        const wrapper = mount(FileList);
        expect(wrapper.text()).toContain('a.txt');
    });
});