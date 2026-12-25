import { EDITABLE, readMetadata, writeMetadata } from '../pdf/metadata.js';

const { defineComponent, inject, reactive, computed } = Vue;

export const MetadataPanel = defineComponent({
    setup() {
        const store = inject('store');
        const name = store.state.doc;
        const { fields, other, xmp } = readMetadata(store.handler.doc(name));
        const values = reactive({ ...fields });
        const changed = computed(() => EDITABLE.some(([key]) => values[key] !== fields[key]));
        const nothing = !other.length && !xmp && Object.values(fields).every(v => !v);

        const write = (next, summary) => store.edit('Saving metadata', async () => {
            const doc = await store.handler.freshDoc(name);
            writeMetadata(doc, next);
            return doc.save();
        }, summary);
        return { store, EDITABLE, values, other, changed, nothing, save: () => write({ ...values }, 'Metadata saved'), clear: () => write(null, 'Metadata removed') };
    },
    template: `
        <div class="security-card">
            <p>What this file says about itself to anyone who opens it.</p>
            <label v-for="[key, label] in EDITABLE" :key="key" class="field"><span class="field__label">{{ label }}</span>
                <n-input v-model:value="values[key]" size="small" placeholder="Empty"/></label>
            <dl v-if="other.length" class="pdf-meta"><template v-for="[label, value] in other" :key="label"><dt>{{ label }}</dt><dd>{{ value }}</dd></template></dl>
            <div class="props-row">
                <n-button type="primary" :disabled="!changed || !!store.state.busy" @click="save">Save</n-button>
                <n-button :disabled="nothing || !!store.state.busy" @click="clear">Remove all metadata</n-button>
            </div>
        </div>`,
});
