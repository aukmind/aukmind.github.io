import { useNaiveTheme, useNaiveOverrides } from "/shared/theme.js";
import {
  STYLES, convert, normalize, addLines, getFormattingState, stateOf, lastLetter, toggleList, nextListItem, fromMarkdown, looksLikeMarkdown,
} from "./unicode.js";
const { createApp, defineComponent, ref, computed, reactive, nextTick, watch, onMounted } = Vue;
const naive = window.naive;

const FONT_SETTINGS = [
  { field: "bold", label: "Bold", styles: ["sans-bold", "bold"] },
  { field: "italic", label: "Italic", styles: ["sans-italic", "italic"] },
  { field: "boldItalic", label: "Bold + italic", styles: ["sans-bold-italic", "bold-italic"] },
  { field: "script", label: "Script", styles: ["bold-script", "script", "bold-fraktur", "fraktur", "double-struck", "monospace"] },
].map((s) => ({
  ...s,
  options: s.styles.map((key) => ({ value: key, label: convert(STYLES[key].label, key) })),
}));

const FORMATS = [
  { type: "bold", flag: "isBold", hotkey: "b", label: "<strong>B</strong>", title: "Bold (Ctrl+B)" },
  { type: "italic", flag: "isItalic", hotkey: "i", label: "<em>I</em>", title: "Italic (Ctrl+I)" },
  { type: "script", flag: "isScript", hotkey: "s", label: "𝒮", title: "Script (Ctrl+S)" },
  { type: "underline", flag: "isUnderline", hotkey: "u", label: "<u>U</u>", title: "Underline (Ctrl+U)" },
  { type: "strike", flag: "isStrike", label: "<s>S</s>", title: "Strikethrough" },
];

const EMOJI = "👋 👉 👇 ✅ ❌ ⭐ 🔥 🚀 💡 🎯 📈 📉 📊 📌 📣 📅 ⏰ 💼 🤝 🙏 👏 💪 🙌 🎉 🏆 ❤️ 😀 😅 😂 🤔 😍 🤯 👀 🧠 🛠️ ⚙️ 🤖 💻 📱 🌍 🌱 💰 🔒 🔗 📝 📚 ❓ ⚡ ➡️".split(" ");
const DRAFT_KEY = "linkedin.draft";
const NAV_KEYS = /^(Arrow|Home|End|Page)/;

const blankState = () => stateOf();
const hasPending = (s) => Object.values(s).some(Boolean);

function applyToggleToState(state, formatType) {
  const next = { ...state };
  const key = FORMATS.find((f) => f.type === formatType).flag;
  next[key] = !next[key];
  if (formatType === "script" && next.isScript) {
    next.isBold = false;
    next.isItalic = false;
  } else if (next[key] && (formatType === "bold" || formatType === "italic")) {
    next.isScript = false;
  }
  return next;
}

function textBefore(root, node, offset) {
  const range = document.createRange();
  range.setStart(root, 0);
  range.setEnd(node, offset);
  return range.toString();
}

function selectOffsets(root, start, end) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let pos = 0, started = false, node;
  while ((node = walker.nextNode())) {
    const next = pos + node.length;
    if (!started && start <= next) { range.setStart(node, start - pos); started = true; }
    if (started && end <= next) { range.setEnd(node, end - pos); break; }
    pos = next;
  }
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
}

// execCommand is deprecated but it's the only way to keep edits on the native undo stack.
// Chrome turns "\n" inside insertText into <div>s, even in plaintext-only, so breaks go in separately.
function insertText(text) {
  text.split("\n").forEach((line, i) => {
    if (i) document.execCommand("insertLineBreak");
    if (line) document.execCommand("insertText", false, line);
  });
}

function replaceSelection(root, text) {
  const range = window.getSelection().getRangeAt(0);
  const start = textBefore(root, range.startContainer, range.startOffset).length;
  insertText(text);
  if (text) selectOffsets(root, start, start + text.length);
}

const LinkedinApp = defineComponent({
  template: "#linkedin-app-template",
  setup() {
    const message = naive.useMessage();

    const editorRef = ref(null);
    const editorContent = ref("");
    const charCount = computed(() => editorContent.value.trim().length);
    // An emptied contenteditable keeps a placeholder <br>, so :empty alone misses it.
    const isEmpty = computed(() => ["", "\n"].includes(editorContent.value));
    const charCountClass = computed(() =>
      charCount.value > 3000 ? "char-over" :
      charCount.value > 2800 ? "char-warn" : ""
    );

    const pendingFormatting = reactive(blankState());
    const navigated = ref(false);

    const previewRef = ref(null);
    const previewWidth = ref("phone");
    const expanded = ref(false);
    const folds = ref(false);
    const previewParts = computed(() => editorContent.value.trim().split(/(https?:\/\/\S+|(?<![\p{L}\p{N}_])[#@][\p{L}\p{N}_]+)/u)
      .map((text, i) => ({ text, link: i % 2 === 1 })).filter((p) => p.text));
    watch([previewParts, previewWidth, previewRef], async () => {
      await nextTick();
      const el = previewRef.value;
      if (!el) return;
      const was = expanded.value;
      el.classList.add("preview__text--folded");
      folds.value = el.scrollHeight > el.clientHeight + 2;
      if (was) el.classList.remove("preview__text--folded");
    }, { flush: "post" });

    onMounted(() => {
      let saved = "";
      try { saved = localStorage.getItem(DRAFT_KEY) || ""; } catch {}
      if (!saved) return;
      editorRef.value.textContent = saved;
      syncEditorContent();
    });

    let savedConfig = {};
    try { savedConfig = JSON.parse(localStorage.getItem("typographyConfig")) || {}; } catch {}
    const config = reactive(Object.fromEntries(FONT_SETTINGS.map(({ field, styles }) =>
      [field, styles.includes(savedConfig[field]) ? savedConfig[field] : styles[0]]
    )));

    function styleFor(s) {
      if (s.isScript) return config.script;
      if (s.isBold && s.isItalic) return config.boldItalic;
      if (s.isBold) return config.bold;
      if (s.isItalic) return config.italic;
      return null;
    }

    const restyled = (text, state) => addLines(convert(normalize(text), styleFor(state)), state);

    function inferStateFromContext(node, offset) {
      return getFormattingState(lastLetter(textBefore(editorRef.value, node, offset)));
    }

    function syncEditorContent() {
      editorContent.value = editorRef.value.innerText;
      try {
        isEmpty.value ? localStorage.removeItem(DRAFT_KEY) : localStorage.setItem(DRAFT_KEY, editorContent.value);
      } catch {}
    }

    // Any DOM update during the input event closes Chrome's typing group, making undo go char by char.
    function handleInput() {
      setTimeout(syncEditorContent);
    }

    const caretOffset = () => {
      const range = window.getSelection().getRangeAt(0);
      return textBefore(editorRef.value, range.startContainer, range.startOffset).length;
    };

    function continueList(e) {
      const range = window.getSelection().getRangeAt(0);
      if (!range.collapsed) return;
      const line = textBefore(editorRef.value, range.startContainer, range.startOffset).split("\n").at(-1);
      const item = nextListItem(normalize(line));
      if (item === null) return;
      e.preventDefault();
      if (item) return insertText("\n" + item);
      const end = caretOffset();
      selectOffsets(editorRef.value, end - line.length, end);
      document.execCommand("delete");
    }

    // Phone keyboards compose whole words, which can't be changed while they're typed: restyle each one once it's done.
    function handleComposition(e) {
      if (!e.data || !hasPending(pendingFormatting)) return;
      const styled = restyled(e.data, pendingFormatting);
      setTimeout(() => {
        const root = editorRef.value;
        const end = caretOffset();
        const start = end - e.data.length;
        if (styled === e.data || start < 0) return;
        selectOffsets(root, start, end);
        if (window.getSelection().toString() !== e.data) return selectOffsets(root, end, end);
        insertText(styled);
        syncEditorContent();
      });
    }

    function handleBeforeInput(e) {
      if (e.inputType === "insertLineBreak" || e.inputType === "insertParagraph") return continueList(e);
      if (e.inputType !== "insertText" || !e.data || !e.cancelable || !hasPending(pendingFormatting)) return;
      const converted = restyled(e.data, pendingFormatting);
      if (converted === e.data) return;
      e.preventDefault();
      insertText(converted);
    }

    function handleKeydown(e) {
      if (NAV_KEYS.test(e.key)) navigated.value = true;
      if (!(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey) return;
      const fmt = FORMATS.find((f) => f.hotkey === e.key.toLowerCase());
      if (fmt) { e.preventDefault(); toggleFormat(fmt.type); }
    }

    function toggleFormat(formatType) {
      const sel = window.getSelection();
      if (sel.rangeCount === 0) return;
      const range = sel.getRangeAt(0);
      const root = editorRef.value;
      const inside = root.contains(range.commonAncestorContainer);

      if (range.collapsed || !inside) {
        Object.assign(pendingFormatting, applyToggleToState(pendingFormatting, formatType));
        root.focus();
        return;
      }

      restyle(applyToggleToState(getFormattingState(range.toString()), formatType));
    }

    function clearFormatting() {
      restyle(blankState());
    }

    // Rewrites the selection in the target style, or the whole post (keeping the caret) when nothing is selected.
    function restyle(target) {
      Object.assign(pendingFormatting, target);
      const root = editorRef.value;
      const sel = window.getSelection();
      const range = sel.rangeCount ? sel.getRangeAt(0) : null;
      const inside = range && root.contains(range.commonAncestorContainer);
      const whole = !inside || range.collapsed;
      const caret = whole && inside ? normalize(textBefore(root, range.startContainer, range.startOffset)).length : null;

      root.focus();
      if (whole) sel.selectAllChildren(root);
      const text = sel.getRangeAt(0).toString();
      const styled = restyled(text, target);
      if (styled !== text) replaceSelection(root, styled);
      if (whole) selectOffsets(root, caret ?? styled.length, caret ?? styled.length);
      syncEditorContent();
    }

    function makeList(ordered) {
      const root = editorRef.value;
      root.focus();
      const range = window.getSelection().getRangeAt(0);
      const all = document.createRange();
      all.selectNodeContents(root);
      const text = all.toString();
      let start = textBefore(root, range.startContainer, range.startOffset).length;
      let end = textBefore(root, range.endContainer, range.endOffset).length;
      const collapsed = start === end;
      // Selecting whole lines often includes the line break after the last one.
      if (!collapsed && text[end - 1] === "\n") end--;
      start = text.lastIndexOf("\n", start - 1) + 1;
      const next = text.indexOf("\n", end);
      end = next < 0 ? text.length : next;
      const listed = toggleList(text.slice(start, end), ordered);
      if (end > start) selectOffsets(root, start, end);
      insertText(listed);
      if (!collapsed) selectOffsets(root, start, start + listed.length);
      syncEditorContent();
    }

    function insertEmoji(e) {
      editorRef.value.focus();
      insertText(e);
      syncEditorContent();
    }

    const hasMarkdown = computed(() => looksLikeMarkdown(editorContent.value));
    function convertMarkdown() {
      const root = editorRef.value;
      root.focus();
      const text = editorContent.value.replace(/\n$/, "");
      window.getSelection().selectAllChildren(root);
      insertText(fromMarkdown(text, restyled));
      syncEditorContent();
      message.info("Formatted. Press Ctrl+Z to undo.");
    }

    function clearEditor() {
      editorRef.value.focus();
      document.execCommand("selectAll");
      document.execCommand("delete");
      Object.assign(pendingFormatting, blankState());
      syncEditorContent();
      message.info("Editor cleared. Press Ctrl+Z to undo.");
    }

    function updateToolbarState() {
      const sel = window.getSelection();
      if (!sel.rangeCount || !editorRef.value || !editorRef.value.contains(sel.anchorNode)) return;
      const range = sel.getRangeAt(0);

      let next;
      if (range.collapsed) {
        // Typing keeps the look you chose; moving the caret takes on the look of the text there.
        if (!navigated.value) return;
        navigated.value = false;
        next = inferStateFromContext(range.startContainer, range.startOffset);
      } else {
        const text = range.toString();
        if (!text) return;
        next = getFormattingState(text);
      }

      Object.assign(pendingFormatting, next);
    }

    async function copyToClipboard() {
      const text = editorContent.value.trim();
      if (!text) {
        message.warning("Editor is empty. Add some content first.");
        return;
      }
      try {
        await navigator.clipboard.writeText(text);
        message.success("Copied with Unicode formatting. Paste it into LinkedIn.");
      } catch (err) {
        console.error("Clipboard write failed:", err);
        message.error("Failed to copy. Please select and copy manually.");
      }
    }

    document.addEventListener("selectionchange", () => nextTick(updateToolbarState));

    const savedFlash = reactive({});
    const flashTimers = {};

    for (const { field } of FONT_SETTINGS) {
      watch(() => config[field], () => {
        localStorage.setItem("typographyConfig", JSON.stringify(config));
        savedFlash[field] = true;
        clearTimeout(flashTimers[field]);
        flashTimers[field] = setTimeout(() => { savedFlash[field] = false; }, 3000);
      });
    }

    return {
      editorRef, previewRef, previewWidth, previewParts, expanded, folds, navigated,
      emoji: EMOJI, insertEmoji, makeList, hasMarkdown, convertMarkdown, handleComposition,
      charCount,
      charCountClass,
      isEmpty,
      pendingFormatting,
      config,
      savedFlash,
      fontSettings: FONT_SETTINGS,
      formats: FORMATS,
      handleBeforeInput,
      handleInput,
      handleKeydown,
      toggleFormat,
      clearFormatting,
      clearEditor,
      copyToClipboard,
    };
  },
});

const app = createApp({
  setup() {
    const theme = useNaiveTheme();
    return { theme, overrides: useNaiveOverrides(theme) };
  },
});
app.use(naive);
app.component("linkedin-app", LinkedinApp);
app.mount("#app");
