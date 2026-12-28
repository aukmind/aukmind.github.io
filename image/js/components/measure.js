import { ImageStage, ImageNav, Icon, ICONS, useOpEditor, sizeOf } from './shared.js';
import { OptionsToggle, OptionsPanel } from '/shared/options.js';
import { useMeasures, MeasureLayer, MeasurePalette, MeasureScale, MeasureSide, MeasureNote, scaleLabel, saveCsv } from '/shared/measure/editor.js';
import { scaleView, DEFAULT_SCALE } from '/shared/measure/units.js';
import { splitMeasures } from '../img/ops.js';
import { outputGeometry } from '../img/render.js';
import { plural } from '../util.js';

const { defineComponent, inject, ref, computed } = Vue;

const DPI = 96; // what a photo that doesn't say gets in a PDF too
const split = (item, ops) => splitMeasures(ops, item.width, item.height);

// Measures are one op, drawn into saved photos and live in a PDF. The photo's scale and print resolution are kept with them.
export const MeasureTool = defineComponent({
    components: { ImageStage, ImageNav, Icon, OptionsToggle, OptionsPanel, MeasureLayer, MeasurePalette, MeasureNote, MeasureScale, MeasureSide },
    setup() {
        const store = inject('store');
        const panel = ref(null);
        const key = ref(null);
        const size = ref({ width: 1000, height: 1000 });
        const viewFor = (scale, box) => ({ ...box, paperMm: 25.4 / (scale.dpi || DPI), px: true });
        const ed = useMeasures({
            page: key, single: true,
            infoOf: () => viewFor(ed.model.scale, size.value),
            goTo: (id) => go(items.value.findIndex(i => i.id === id)),
            onError: err => store.message.error(err.message),
        });

        let loaded = null;
        const opOf = ({ items: list, scale: { dpi, ...scale } }, { width, height }) => (list.length || scale.ratio
            ? { type: 'measure', width, height, dpi, scale, items: list.map(({ page, ...m }) => m) } : null);
        const { items, index, current, go, parts, applyCurrent } = useOpEditor('measure', {
            split,
            load: (last, item, base) => {
                loaded = last;
                key.value = item?.id ?? null;
                size.value = (item && sizeOf(item, base)) || { width: 1000, height: 1000 };
                const dpi = last?.dpi ?? (item?.dpi || DPI) * (item?.width ? outputGeometry(base, item.width, item.height).scale : 1);
                ed.load({ items: (last?.items || []).map(m => ({ ...m, page: item.id })), scale: { ...(last?.scale || DEFAULT_SCALE), dpi } });
            },
            toOp: () => {
                if (!ed.dirty()) return loaded;
                ed.settle();
                return opOf(ed.model, size.value);
            },
        });

        const apply = () => applyCurrent(item => `Measured ${item.name}`);
        const targets = computed(() => items.value.length);
        // The same scale on every picked photo; each keeps its own measures and print resolution.
        const scaleToAll = () => {
            ed.settle();
            const { dpi: _, ...scale } = ed.model.scale;
            const mine = opOf(ed.model, size.value);
            store.edit(items.value, (item, ops) => {
                const { base, last } = split(item, ops);
                if (item === current.value) return mine ? [...base, mine] : base;
                const box = sizeOf(item, base);
                const op = opOf({ items: last?.items || [], scale: { dpi: last?.dpi ?? (item.dpi || DPI) * box.scale, ...scale } }, box);
                return op ? [...base, op] : base;
            }, n => `Same scale on ${plural(n, 'photo')}`);
        };

        const groups = computed(() => items.value.map((item) => {
            const label = item.name;
            if (item.id === key.value) return { key: item.id, label, items: ed.model.items, view: ed.view, scale: ed.model.scale };
            const last = split(item, item.ops).last;
            return last && { key: item.id, label, items: last.items, view: scaleView(last.scale, viewFor(last, {})), scale: last.scale };
        }).filter(g => g?.items.length));
        const csv = () => saveCsv(groups.value, 'measures.csv', 'Photo');
        const total = computed(() => ed.model.items.length);
        const removeAll = () => {
            ed.setMode('select');
            ed.selected = [];
            ed.change({ items: [] });
        };

        return { s: store.state, items, index, current, go, parts, ed, panel, apply, targets, scaleToAll, groups, csv, total, removeAll, scaleLabel, ICONS };
    },
    template: `
        <div class="tool">
            <div class="tool__bar">
                <div class="tool__row">
                    <measure-palette :ed="ed"/>
                    <options-toggle v-model="panel" value="scale" :label="scaleLabel(ed)" :icon="ICONS.ruler"/>
                    <image-nav v-if="items.length > 1" :items="items" :index="index" @update:index="go"/>
                </div>
                <options-panel :open="panel === 'scale'">
                    <measure-scale :ed="ed" @draw="panel = null" thing="photo">
                        <label class="field"><span class="field__label">Print resolution, dpi</span>
                            <n-input-number :value="Math.round(ed.model.scale.dpi)" @update:value="v => v > 0 && ed.setScale({ dpi: v })" :min="1" :show-button="false" size="small" class="measure-scale__ratio"/></label>
                        <n-button v-if="targets > 1" size="small" :disabled="!!s.busy" @click="scaleToAll">Use on {{ s.selected.length ? 'the ' + targets + ' picked' : 'all ' + targets }} photos</n-button>
                    </measure-scale>
                </options-panel>
                <div class="tool__primary">
                    <n-button :disabled="!ed.past.length && !ed.drawing" @click="ed.undo()" title="Undo (Ctrl+Z)"><template #icon><icon :d="ICONS.undo"/></template>Undo</n-button>
                    <n-button type="primary" :disabled="!!s.busy || !current" @click="apply">
                        Apply<template v-if="index < items.length - 1"> &amp; next</template>
                    </n-button>
                </div>
            </div>
            <div v-if="current" class="editor">
                <div class="editor__main">
                    <measure-note :ed="ed"/>
                    <image-stage :item="current" :ops="parts.base" v-slot="{ width, url }">
                        <measure-layer :ed="ed" :width="width" :url="url"/>
                    </image-stage>
                </div>
                <measure-side :ed="ed" :groups="groups" @csv="csv">
                    <n-button size="small" type="error" secondary :disabled="!total" @click="removeAll">Remove all</n-button>
                </measure-side>
            </div>
        </div>`,
});
