import { Icon, ICONS } from './shared.js';
import { LEVELS, compressPdf } from '../pdf/compress.js';
import { formatSize } from '../util.js';

const { defineComponent, inject, ref, computed } = Vue;

export const CompressTool = defineComponent({
    components: { Icon },
    setup() {
        const store = inject('store');
        const level = ref('balanced');
        const result = ref(null);
        const info = computed(() => store.docInfo);

        const apply = async () => {
            const { name } = info.value;
            let summary = null;
            result.value = null;
            // One step, so pages added meanwhile wait their turn instead of being overwritten.
            const done = await store.edit('Compressing', async (progress) => {
                const before = store.handler.file(name).size;
                const bytes = await compressPdf(await store.handler.freshDoc(name), level.value, progress);
                if (bytes.length > before * 0.98) {
                    result.value = 'This PDF is already compact: nothing worth saving at this level.';
                    return null;
                }
                summary = `${formatSize(before)} → ${formatSize(bytes.length)} (${Math.round((1 - bytes.length / before) * 100)}% smaller)`;
                return bytes;
            }, () => `Compressed · ${summary}`);
            if (done) result.value = summary;
        };
        return { store, info, level, levels: Object.entries(LEVELS), result, apply, formatSize, ICONS };
    },
    template: `
        <div class="tool tool--narrow">
            <div class="security-card">
                <p>Shrinks the pictures in <strong>{{ info.name }}</strong> ({{ formatSize(info.size) }}) and drops leftover data. Text stays sharp and selectable.</p>
                <n-radio-group v-model:value="level" class="compress-levels">
                    <n-radio v-for="[key, l] in levels" :key="key" :value="key"><strong>{{ l.label }}</strong> · {{ l.hint }}</n-radio>
                </n-radio-group>
                <n-button type="primary" block :disabled="!!store.state.busy" @click="apply">Compress</n-button>
                <p v-if="result" role="status">{{ result }}</p>
            </div>
        </div>`,
});
