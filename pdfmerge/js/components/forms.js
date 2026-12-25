import { PageStage, PageNav, boxStyle, useKeydown } from './shared.js';
import { readFormFields, fillForm } from '../pdf/forms.js';

const { defineComponent, inject, ref, reactive, computed, onBeforeUnmount } = Vue;

// "topmostSubform[0].Page1[0].first_name[0]" -> "first name"
function prettyName(name) {
    const last = name.split('.').pop().replace(/\[\d+\]/g, '');
    return last.replace(/[_-]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').trim() || name;
}

export const FormsTool = defineComponent({
    components: { PageStage, PageNav },
    setup() {
        const store = inject('store');
        const name = store.state.doc;
        const count = store.docInfo.pageCount;
        const flatten = ref(false);
        let fields = [];
        try {
            fields = readFormFields(store.handler.doc(name));
        } catch (err) {
            console.error('Unreadable form', err);
        }
        const editable = fields
            .filter(f => f.type !== 'unsupported' && f.places.length)
            .map(f => ({ ...f, label: f.label || prettyName(f.name) }));
        const values = reactive(Object.fromEntries(editable.map(f => [f.name, f.value])));
        const toOptions = (opts) => opts.map(o => ({ label: o, value: o }));

        const view = ref('page');
        const pages = [...new Set(editable.flatMap(f => f.places.map(p => p.page)))].sort((a, b) => a - b);
        const page = ref(pages[0] || 1);
        const marks = new Set(pages);
        const go = (p) => { if (view.value === 'page' && p >= 1 && p <= count) page.value = p; };
        useKeydown((e) => {
            if (e.key === 'ArrowLeft') go(page.value - 1);
            else if (e.key === 'ArrowRight') go(page.value + 1);
        });
        // One entry per spot on the page, top to bottom so Tab follows the form.
        const spots = computed(() => editable
            .flatMap(f => f.places.filter(p => p.page === page.value).map(p => ({ f, ...p, key: `${f.name}#${p.index}` })))
            .sort((a, b) => (Math.abs(a.rect.y - b.rect.y) > 0.008 ? a.rect.y - b.rect.y : a.rect.x - b.rect.x)));
        const spotStyle = ({ f, rect }, width) => {
            const pt = width / store.handler.geometry(name, page.value).width;
            const height = (rect.h * width) / store.pageAspect(name, page.value);
            return { ...boxStyle(rect), fontSize: `${f.multiline || f.type === 'multiselect' ? Math.min(10 * pt, height * 0.7) : Math.min(12 * pt, height * 0.72)}px` };
        };
        const isOn = (f, index) => values[f.name] === f.options[index];

        const changed = () => Object.fromEntries(editable
            .filter(f => JSON.stringify(values[f.name]) !== JSON.stringify(f.value)).map(f => [f.name, values[f.name]]));
        const save = () => store.edit('Filling form',
            async () => fillForm(await store.handler.freshDoc(name), changed(), flatten.value), 'Form filled');
        const draft = { dirty: () => flatten.value || Object.keys(changed()).length > 0, apply: save };
        store.setDraft(draft);
        onBeforeUnmount(() => store.clearDraft(draft));

        return { store, name, count, editable, values, flatten, toOptions, save, view, page, marks, spots, spotStyle, isOn, boxStyle };
    },
    template: `
        <div class="tool">
            <div class="tool__bar">
                <div class="tool__row">
                    <n-radio-group v-if="editable.length" v-model:value="view" size="small" aria-label="Fill in">
                        <n-radio-button value="page">On the page</n-radio-button>
                        <n-radio-button value="list">As a list</n-radio-button>
                    </n-radio-group>
                    <page-nav v-if="view === 'page' && count > 1" v-model:page="page" :count="count" :marks="marks" marks-label="Fields on:"/>
                    <span v-else-if="editable.length" class="tool__count">{{ editable.length }} field{{ editable.length > 1 ? 's' : '' }}</span>
                    <label v-if="editable.length" class="inline-switch"><n-switch v-model:value="flatten" size="small"/> Lock fields after filling</label>
                    <div v-if="editable.length" class="tool__primary">
                        <n-button type="primary" :disabled="!!store.state.busy" @click="save">Apply</n-button>
                    </div>
                </div>
                <div v-if="!editable.length" class="notice notice--info">
                    <span class="notice__text"><strong>No fillable fields in this PDF.</strong> To write on it anyway, use the Edit tool.</span>
                    <span class="notice__actions"><n-button size="small" @click="store.setTool('edit', { page })">Edit page {{ page }}</n-button></span>
                </div>
                <span v-else-if="view === 'page' && !spots.length" class="tool__count" role="status">No fields on this page.</span>
            </div>
            <page-stage v-if="view === 'page'" :name="name" :page="page" readable v-slot="{ width }">
                <div class="form-layer">
                    <template v-for="s in spots" :key="s.key">
                        <textarea v-if="s.f.type === 'text' && s.f.multiline" v-model="values[s.f.name]" class="form-spot" :style="spotStyle(s, width)"
                            :title="s.f.label" :aria-label="s.f.label" :disabled="s.f.readOnly" :maxlength="s.f.maxLength"></textarea>
                        <input v-else-if="s.f.type === 'text'" v-model="values[s.f.name]" :type="s.f.password ? 'password' : 'text'" class="form-spot" :style="spotStyle(s, width)"
                            :title="s.f.label" :aria-label="s.f.label" :disabled="s.f.readOnly" :maxlength="s.f.maxLength" autocomplete="off"/>
                        <select v-else-if="s.f.type === 'select'" v-model="values[s.f.name]" class="form-spot" :style="spotStyle(s, width)"
                            :title="s.f.label" :aria-label="s.f.label" :disabled="s.f.readOnly">
                            <option :value="null"></option><option v-for="o in s.f.options" :key="o" :value="o">{{ o }}</option>
                        </select>
                        <select v-else-if="s.f.type === 'multiselect'" v-model="values[s.f.name]" multiple class="form-spot" :style="spotStyle(s, width)"
                            :title="s.f.label" :aria-label="s.f.label" :disabled="s.f.readOnly">
                            <option v-for="o in s.f.options" :key="o" :value="o">{{ o }}</option>
                        </select>
                        <button v-else-if="s.f.type === 'checkbox'" type="button" role="checkbox" :aria-checked="!!values[s.f.name]" class="form-spot form-spot--mark" :style="boxStyle(s.rect)"
                            :title="s.f.label" :aria-label="s.f.label" :disabled="s.f.readOnly" @click="values[s.f.name] = !values[s.f.name]">
                            <svg v-if="values[s.f.name]" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>
                        </button>
                        <button v-else type="button" role="radio" :aria-checked="isOn(s.f, s.index)" class="form-spot form-spot--mark form-spot--radio" :style="boxStyle(s.rect)"
                            :title="s.f.label + ': ' + s.f.options[s.index]" :aria-label="s.f.label + ': ' + s.f.options[s.index]" :disabled="s.f.readOnly"
                            @click="values[s.f.name] = isOn(s.f, s.index) ? null : s.f.options[s.index]">
                            <svg v-if="isOn(s.f, s.index)" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6"/></svg>
                        </button>
                    </template>
                </div>
            </page-stage>
            <div v-else class="form-grid">
                <label v-for="f in editable" :key="f.name" :class="['form-field', { 'form-field--wide': f.multiline || f.type === 'multiselect' }]" :title="f.name">
                    <span class="field__label">{{ f.label }}<em v-if="f.readOnly"> · read-only</em></span>
                    <n-input v-if="f.type === 'text'" v-model:value="values[f.name]" :type="f.multiline ? 'textarea' : f.password ? 'password' : 'text'" :disabled="f.readOnly" :maxlength="f.maxLength"
                        :autosize="f.multiline ? { minRows: 2, maxRows: 8 } : false"/>
                    <n-checkbox v-else-if="f.type === 'checkbox'" v-model:checked="values[f.name]" :disabled="f.readOnly">Checked</n-checkbox>
                    <n-select v-else-if="f.type === 'select'" v-model:value="values[f.name]" :options="toOptions(f.options)" clearable :disabled="f.readOnly"/>
                    <n-select v-else-if="f.type === 'multiselect'" v-model:value="values[f.name]" :options="toOptions(f.options)" multiple clearable :disabled="f.readOnly"/>
                    <n-radio-group v-else-if="f.type === 'radio'" v-model:value="values[f.name]" :disabled="f.readOnly">
                        <n-radio v-for="o in f.options" :key="o" :value="o" :label="o"/>
                    </n-radio-group>
                </label>
            </div>
        </div>`,
});
