import { ImageStage, ImageNav, Icon, ICONS, startDrag, resizeRect, boxStyle, useKeydown, useImageStepper, aspectOf, sizeOf } from './shared.js';
import { ASPECTS, fittedBox, lockAspect, drawnBox, moveBox, isFullBox } from '../img/crop.js';
import { cropPixels } from '../img/render.js';
import { plural } from '../util.js';

const { defineComponent, inject, ref, reactive, computed, watch, onBeforeUnmount } = Vue;

const MIN = 0.03;
const MARGIN = 0.04;

const Neighbor = defineComponent({
    components: { Icon },
    props: { item: Object, label: String, icon: String },
    emits: ['go'],
    setup(props) {
        const store = inject('store');
        const thumb = computed(() => (props.item ? store.thumb(props.item) : null));
        watch([() => props.item, () => props.item?.ops], () => props.item && store.wantThumb(props.item), { immediate: true });
        const aspect = computed(() => (props.item ? aspectOf(props.item) : 1));
        return { thumb, aspect };
    },
    template: `
        <button v-if="item" type="button" class="crop-neighbor" @click="$emit('go')" :title="label + ': ' + item.name">
            <span class="crop-neighbor__sheet" :style="{ aspectRatio: aspect }">
                <img v-if="thumb" :src="thumb" alt="" draggable="false"/>
            </span>
            <span class="crop-neighbor__label"><icon :d="icon" :size="14"/>{{ label }}</span>
        </button>
        <div v-else class="crop-neighbor crop-neighbor--empty"></div>`,
});

// Photo by photo: big current image, the next and previous on the sides. The box (and its shape) carries over.
export const CropTool = defineComponent({
    components: { ImageStage, ImageNav, Neighbor, Icon },
    setup() {
        const store = inject('store');
        const s = store.state;
        const { items, index, current, go } = useImageStepper();
        const shape = ref('free');
        const rect = reactive(fittedBox(null, 1, MARGIN));
        const overlay = ref(null);

        // Turned a few degrees before the crop; belongs to the photo in front of you, so it never carries over.
        const angle = ref(0);
        const straightened = (item) => (angle.value ? [...item.ops, { type: 'straighten', deg: angle.value }] : item.ops);
        const stageOps = computed(() => (current.value ? straightened(current.value) : null));

        const ratio = computed(() => (current.value ? aspectOf(current.value) : 1));
        const aspectValue = (item = current.value) => {
            const a = ASPECTS.find(x => x.key === shape.value)?.value ?? null;
            return a === 'original' ? (item ? aspectOf(item) : null) : a;
        };
        // The box was changed on this photo, so it's work to keep: a box that only carried over, or the starting one, isn't.
        const touched = ref(false);
        const reset = () => Object.assign(rect, fittedBox(aspectValue(), ratio.value, shape.value === 'free' ? MARGIN : 0));
        const resetBox = () => {
            reset();
            touched.value = false;
        };
        const pickShape = (key) => {
            if (shape.value === key) return;
            shape.value = key;
            reset();
            touched.value = key !== 'free';
        };
        // Straightening alone shouldn't also trim the starting box's margin.
        watch(angle, (now, was) => { if (!was && shape.value === 'free' && rect.x === MARGIN && rect.y === MARGIN) Object.assign(rect, fittedBox(null, 1)); });
        // Leaving a photo applies what was set on it. On the next one a locked box is re-fitted, a free one keeps its place.
        watch([current, ratio], ([now, newRatio], [before, oldRatio]) => {
            if (now !== before) {
                settle(before);
                angle.value = 0;
                touched.value = false;
            }
            if (newRatio !== oldRatio && shape.value !== 'free') reset();
        });

        const drag = (event, mode) => {
            if (!event.isPrimary) return;
            const orig = { ...rect };
            const a = aspectValue();
            startDrag(event, overlay.value, (p, st) => {
                const dx = p.x - st.x, dy = p.y - st.y;
                if (mode === 'move') Object.assign(rect, moveBox(orig, dx, dy));
                else if (mode === 'new') Object.assign(rect, drawnBox(st, p, a, ratio.value, MIN));
                else Object.assign(rect, lockAspect(resizeRect(orig, mode, dx, dy, MIN), mode, a, ratio.value));
            }, (end) => {
                if (!end) Object.assign(rect, orig); // a pinch started
                else if (['x', 'y', 'w', 'h'].some(k => rect[k] !== orig[k])) touched.value = true;
            });
        };

        const sizeLabel = computed(() => {
            const size = current.value && sizeOf(current.value, stageOps.value);
            if (!size) return '';
            const box = cropPixels(rect, size.width, size.height);
            return `${box.width} × ${box.height}`;
        });

        // Same box on every photo; a fixed shape is re-fitted to each photo's proportions.
        const boxFor = (item) => {
            if (shape.value === 'free' || item === current.value) return { ...rect };
            return fittedBox(aspectValue(item), aspectOf(item));
        };
        const crop = (list, summary) => store.edit(list, (item, ops) => {
            const box = boxFor(item);
            return [...(item === current.value ? straightened(item) : ops), ...(isFullBox(box) ? [] : [{ type: 'crop', ...box }])];
        }, summary);

        const dirtyOn = (item) => !!item && s.images.includes(item) && item.status === 'ready' && (!!angle.value || (touched.value && !isFullBox(rect)));
        const settle = (item) => {
            if (!dirtyOn(item)) return;
            const ops = [...(angle.value ? [{ type: 'straighten', deg: angle.value }] : []), ...(touched.value && !isFullBox(rect) ? [{ type: 'crop', ...rect }] : [])];
            angle.value = 0;
            touched.value = false;
            store.edit([item], (i, before) => [...before, ...ops], `Cropped ${item.name}`);
        };
        const pending = {
            onStage: true,
            dirty: () => dirtyOn(current.value),
            apply: () => {
                settle(current.value);
                reset(); // the box was for the photo as it was
            },
        };
        store.setDraft(pending);
        onBeforeUnmount(() => {
            store.flushDraft();
            store.clearDraft(pending);
        });

        const cropThis = () => {
            const item = current.value;
            if (!item || (isFullBox(rect) && !angle.value)) return;
            if (!crop([item], `Cropped ${item.name}`)) return;
            angle.value = 0;
            touched.value = false;
            if (index.value < items.value.length - 1) go(index.value + 1);
            else store.setTool('convert');
        };
        const cropAll = () => {
            if (!crop(items.value, n => `Cropped ${plural(n, 'image')}`)) return;
            angle.value = 0;
            touched.value = false;
            store.setTool('convert');
        };

        useKeydown((e) => {
            if (e.key !== 'Enter' || s.busy) return;
            e.preventDefault();
            cropThis();
        });

        return { store, s, items, index, current, go, shape, rect, angle, stageOps, overlay, drag, sizeLabel, cropThis, cropAll, resetBox, pickShape, boxStyle, ASPECTS, ICONS };
    },
    template: `
        <div class="tool">
            <div class="tool__bar">
                <div class="tool__row">
                    <div class="convert-pick__options aspect-pick" role="group" aria-label="Shape">
                        <button v-for="a in ASPECTS" :key="a.key" type="button"
                            :class="['convert-pick__option', 'convert-pick__option--sm', { 'convert-pick__option--on': shape === a.key }]" @click="pickShape(a.key)">{{ a.label }}</button>
                    </div>
                    <image-nav v-if="items.length > 1" :items="items" :index="index" @update:index="go"/>
                </div>
                <div class="tool__primary">
                    <n-button quaternary @click="resetBox">Reset box</n-button>
                    <n-button v-if="items.length > 1" :disabled="!!s.busy" @click="cropAll">Crop all {{ items.length }}</n-button>
                    <n-button type="primary" :disabled="!!s.busy || !current" @click="cropThis">
                        Crop<template v-if="index < items.length - 1"> &amp; next</template>
                    </n-button>
                </div>
            </div>
            <div v-if="current" class="crop-flow">
                <neighbor :item="items[index - 1]" label="Previous" :icon="ICONS.left" @go="go(index - 1)"/>
                <div class="crop-flow__main">
                    <div class="straighten">
                        <span class="field__label">Straighten {{ angle }}°</span>
                        <n-slider v-model:value="angle" :min="-15" :max="15" :step="0.5" :marks="{ 0: '' }" :tooltip="false" @dblclick="angle = 0"/>
                    </div>
                    <image-stage :item="current" :ops="stageOps">
                        <div class="crop" ref="overlay" @pointerdown="drag($event, 'new')">
                            <div class="crop__rect" :style="boxStyle(rect)" @pointerdown="drag($event, 'move')">
                                <span class="crop__size">{{ sizeLabel }}</span>
                                <span v-for="h in ['nw', 'ne', 'sw', 'se', 'n', 's', 'e', 'w']" :key="h" :class="['crop__handle', 'crop__handle--' + h]"
                                      @pointerdown="drag($event, h)"></span>
                            </div>
                        </div>
                    </image-stage>
                    <p class="tool__note">Drag the box or its handles · pinch to zoom · Enter crops and moves to the next</p>
                </div>
                <neighbor :item="items[index + 1]" label="Next" :icon="ICONS.right" @go="go(index + 1)"/>
            </div>
        </div>`,
});
