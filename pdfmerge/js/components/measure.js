import { PageStage, PageNav, Icon, ICONS } from './shared.js';
import { OptionsToggle, OptionsPanel } from './options.js';
import { saveMeasures } from '../pdf/ops.js';
import { baseName } from '../pdf/handler.js';
import { useMeasures, MeasureLayer, MeasurePalette, MeasureScale, MeasureSide, MeasureNote, scaleLabel, saveCsv } from '/shared/measure/editor.js';
import { readMeasures, infoOf } from '/shared/measure/pdf.js';

const { defineComponent, inject, ref, computed, watch, onBeforeUnmount } = Vue;

export const MeasureTool = defineComponent({
    components: { PageStage, PageNav, Icon, OptionsToggle, OptionsPanel, MeasureLayer, MeasurePalette, MeasureNote, MeasureScale, MeasureSide },
    setup() {
        const store = inject('store');
        const name = store.state.doc;
        const page = ref(1);
        const panel = ref(null);
        const revision = computed(() => store.state.revisions[name] || 0);
        // Stays mounted while the document changes under it, so the count can too.
        const count = computed(() => store.docInfo?.pageCount || 1);
        const geometries = () => Array.from({ length: store.handler.info(name).pageCount }, (_, i) => store.handler.geometry(name, i + 1));

        const ed = useMeasures({
            page,
            infoOf: (key) => {
                void revision.value;
                return infoOf(store.handler.geometry(name, Math.min(key, count.value)));
            },
            goTo: (key) => { page.value = key; },
            undo: () => { if (store.docInfo?.edits && !store.state.busy) store.undoEdit(); },
            onError: err => store.message.error(err.message),
        });

        // What the page already shows of the measures is left out of its picture: they're drawn live, on top.
        let hidden = [];
        const load = () => {
            if (!store.handler.info(name)) return; // renamed or closed
            const { scale, pages } = readMeasures(store.handler.doc(name), geometries());
            hidden = pages.map(p => p.refs);
            page.value = Math.min(page.value, pages.length);
            ed.load({
                scale,
                items: pages.flatMap((p, i) => p.items.map(m => ({ ...m, page: i + 1 }))),
                own: Object.fromEntries(pages.flatMap((p, i) => (p.scale ? [[i + 1, p.scale]] : []))),
            });
        };
        load();
        watch(revision, load, { flush: 'sync' }); // before the stage redraws the page
        const source = (p, scale) => store.handler.renderUrl(name, p, scale, { hide: hidden[p - 1] });

        const state = () => {
            const { items, scale, own } = ed.model;
            return { scale, pages: Array.from({ length: store.handler.info(name).pageCount }, (_, i) => ({ scale: own[i + 1] || null, items: items.filter(m => m.page === i + 1) })) };
        };
        const write = async (options) => {
            ed.settle();
            return saveMeasures(await store.handler.freshDoc(name), geometries(), state(), options);
        };
        const save = () => store.edit('Saving measures', () => write(), 'Measures saved');
        const draft = { dirty: ed.dirty, apply: save };
        store.setDraft(draft);
        onBeforeUnmount(() => store.clearDraft(draft));

        const total = computed(() => ed.model.items.length);
        const removeAll = () => {
            ed.setMode('select');
            ed.selected = [];
            ed.change({ items: [] });
        };
        const drawIn = () => store.edit('Drawing in the measures', () => write({ flatten: true }), 'Measures are now part of the page');

        const groups = computed(() => Array.from({ length: count.value }, (_, i) => i + 1)
            .map(key => ({ key, label: `Page ${key}`, items: ed.model.items.filter(m => m.page === key), view: ed.viewOf(key), scale: ed.scaleOf(key) }))
            .filter(g => g.items.length));
        const csv = () => saveCsv(groups.value, `${baseName(name)}-measures.csv`, 'Page');
        const changed = computed(() => ed.dirty());

        return { store, name, page, count, panel, ed, source, save, removeAll, drawIn, total, groups, csv, changed, scaleLabel, ICONS };
    },
    template: `
        <div class="tool">
            <div class="tool__bar">
                <div class="tool__row">
                    <measure-palette :ed="ed"/>
                    <options-toggle v-model="panel" value="scale" :label="scaleLabel(ed)" :icon="ICONS.ruler"/>
                    <div class="tool__primary">
                        <n-button :disabled="!ed.past.length && !ed.drawing" @click="ed.undo()" title="Undo (Ctrl+Z)"><template #icon><icon :d="ICONS.undo"/></template>Undo</n-button>
                        <n-button type="primary" :disabled="!changed || !!store.state.busy" @click="save">Apply changes</n-button>
                    </div>
                </div>
                <options-panel :open="panel === 'scale'"><measure-scale :ed="ed" @draw="panel = null" :pages="count"/></options-panel>
            </div>
            <div class="editor">
                <div class="editor__main">
                    <page-nav v-model:page="page" :count="count"/>
                    <measure-note :ed="ed"/>
                    <page-stage :name="name" :page="page" :max-height="80" :source="source" v-slot="{ width, url }">
                        <measure-layer :ed="ed" :width="width" :url="url"/>
                    </page-stage>
                </div>
                <measure-side :ed="ed" :groups="groups" @csv="csv">
                    <n-button size="small" :disabled="!total || !!store.state.busy" @click="drawIn" title="Makes them part of the page: they can't be changed afterwards">Draw in for good</n-button>
                    <n-button size="small" type="error" secondary :disabled="!total" @click="removeAll">Remove all</n-button>
                </measure-side>
            </div>
        </div>`,
});
