import { parsePageRanges } from '../pdf/ranges.js';

const { defineComponent, computed } = Vue;

export const splitOptions = () => Vue.reactive({ mode: 'every', every: 1, ranges: '' });

// [{ start, end }] for the chosen options; throws when the ranges can't be read.
export function splitParts({ mode, every, ranges }, count) {
    if (mode === 'ranges') return parsePageRanges(ranges, count);
    const parts = [];
    for (let start = 1; start <= count; start += every) parts.push({ start, end: Math.min(count, start + every - 1) });
    return parts;
}

export const SplitFields = defineComponent({
    props: { options: { type: Object, required: true }, count: { type: Number, required: true }, busy: Boolean },
    emits: ['split'],
    setup(props) {
        const parts = computed(() => {
            try {
                return splitParts(props.options, props.count).length;
            } catch {
                return 0;
            }
        });
        return { parts };
    },
    template: `
        <div class="field"><span class="field__label">Split</span>
            <n-radio-group v-model:value="options.mode" size="small">
                <n-radio-button value="every">Every few pages</n-radio-button>
                <n-radio-button value="ranges">By ranges</n-radio-button>
            </n-radio-group>
        </div>
        <label v-if="options.mode === 'every'" class="field"><span class="field__label">Pages per file</span>
            <n-input-number :value="options.every" @update:value="v => options.every = v || 1" :min="1" :max="count" :precision="0" size="small" class="field__control--sm"/></label>
        <label v-else class="field field--grow"><span class="field__label">One file per range</span>
            <n-input v-model:value="options.ranges" size="small" placeholder="e.g. 1-3, 4-8, 9-" :status="options.ranges.trim() && !parts ? 'error' : undefined"/></label>
        <div class="options__apply">
            <n-button type="primary" :disabled="!parts || busy" @click="$emit('split')">Download {{ parts || '' }} {{ parts === 1 ? 'file' : 'files (ZIP)' }}</n-button>
        </div>`,
});
